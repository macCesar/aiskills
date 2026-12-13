"""Offline release checks with a simulated clock, npm client and archive endpoint."""
import base64
import hashlib
import io
import json
import sys
import tarfile
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
from urllib.error import HTTPError

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "skills/repo-release/scripts"))
import verify_npm as verifier


class Delivery(unittest.TestCase):
    def setUp(self):
        self.name = "@example/tool"
        self.sha = "a" * 40
        manifest = {"name": self.name, "version": "1.2.3"}
        files = {"package.json": json.dumps(manifest).encode(), "dist/generated.js": b"build"}
        data = io.BytesIO()
        with tarfile.open(fileobj=data, mode="w:gz") as archive:
            for name, content in files.items():
                entry = tarfile.TarInfo("package/" + name)
                entry.size = len(content)
                archive.addfile(entry, io.BytesIO(content))
        self.archive = data.getvalue()
        hashes = dict(shasum=hashlib.sha1(self.archive).hexdigest(),
                      integrity="sha512-" + base64.b64encode(hashlib.sha512(self.archive).digest()).decode())
        self.pack = dict(manifest, **hashes, files=[dict(path=k, size=len(v)) for k, v in files.items()])
        self.info = {"version": "1.2.3", "gitHead": self.sha, "dist-tags": {"next": "1.2.3"},
                     "dist": dict(hashes, tarball="https://registry.npmjs.org/tool.tgz")}
        self.now = 0
        self.waits = []

    def sleep(self, seconds):
        self.now += seconds
        self.waits.append(seconds)

    def run_cli(self, metadata, downloads, code=0, pack=None, timeout=None):
        def npm(command, **kwargs):
            self.assertEqual(command[:3], ["npm", "view", "@example/tool@1.2.3"])
            value = next(metadata_iter)
            if isinstance(value, str):
                return SimpleNamespace(returncode=1, stderr=value, stdout="")
            return SimpleNamespace(returncode=0, stderr="", stdout=json.dumps(value))

        metadata_iter = iter(metadata)
        output = io.StringIO()
        with tempfile.TemporaryDirectory() as tmp:
            report = Path(tmp) / "pack.json"
            report.write_text(json.dumps(pack or {self.name: self.pack}))
            argv = ["verify_npm", self.name, "1.2.3", self.sha, str(report), "--tag", "next"]
            if timeout:
                argv.extend(["--timeout", str(timeout)])
            with patch.object(sys, "argv", argv), patch.object(verifier.subprocess, "run", npm), \
                    patch.object(verifier, "urlopen", side_effect=downloads), \
                    patch.object(verifier.time, "sleep", self.sleep), \
                    patch.object(verifier.time, "monotonic", lambda: self.now), \
                    redirect_stdout(output), redirect_stderr(io.StringIO()):
                self.assertEqual(verifier.main(), code)
        return json.loads(output.getvalue())

    def test_metadata_then_archive_propagation(self):
        missing = HTTPError("url", 404, "pending", {}, None)
        result = self.run_cli(["E404", [self.info]], [missing, io.BytesIO(self.archive)])
        self.assertEqual(self.waits, [5, 10])
        self.assertEqual(result["files"], 2)
        self.assertEqual(result["gitHead"], self.sha)

    def test_tag_lag_and_optional_commit(self):
        del self.info["gitHead"]
        stale = dict(self.info, **{"dist-tags": {"next": "1.2.2"}})
        result = self.run_cli([stale, self.info], [io.BytesIO(self.archive)], pack=[self.pack])
        self.assertEqual(result["gitHead"], "unavailable")
        self.assertEqual(self.waits, [5])

    def test_ten_minute_budget(self):
        result = self.run_cli(["E404"] * 20, [], 2)
        self.assertEqual(result["status"], "pending")
        self.assertEqual(self.now, 600)

    def test_custom_archive_deadline(self):
        self.info["dist"]["tarball"] = "https://registry.npmjs.org/archive.tgz"
        errors = [HTTPError("url", 404, "pending", {}, None) for _ in range(3)]
        result = self.run_cli([self.info], errors, 2, timeout=18)
        self.assertEqual(self.waits, [5, 10, 3])
        self.assertIn("404", result["reason"])

    def test_conflicts_do_not_retry(self):
        for metadata, downloads in [
            (dict(self.info, dist=dict(self.info["dist"], shasum="c" * 40)), []),
            ("E403", []), (dict(self.info, gitHead="b" * 40), []),
            (self.info, [io.BytesIO(self.archive + b"changed")]),
        ]:
            self.assertEqual(self.run_cli([metadata], downloads, 1)["status"], "error")
        self.pack["files"].pop()
        result = self.run_cli([self.info], [io.BytesIO(self.archive)], 1)
        self.assertIn("inventory", result["reason"])
        self.assertEqual(self.waits, [])


if __name__ == "__main__":
    unittest.main()
