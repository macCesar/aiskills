#!/usr/bin/env python3
"""Read-only verification of a public npm release against an approved npm pack report."""
import argparse
import base64
import hashlib
import io
import json
import re
import subprocess
import sys
import tarfile
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import urlopen


class Pending(Exception):
    """Only transient failures may enter the retry loop."""


def record(data, package):
    # npm versions return a single record, an array or a name-keyed pack report.
    if isinstance(data, dict) and isinstance(data.get(package), dict) and len(data) == 1:
        data = data[package]
    if isinstance(data, list) and len(data) == 1:
        data = data[0]
    if not isinstance(data, dict):
        raise ValueError("expected exactly one package record")
    return data


def metadata(args, timeout):
    result = subprocess.run([
        "npm", "view", f"{args.package}@{args.version}", "version", "gitHead",
        "dist", "dist-tags", "--json", "--prefer-online", "--fetch-retries=0",
        "--registry=https://registry.npmjs.org/",
    ], capture_output=True, text=True, timeout=timeout)
    if result.returncode:
        error = result.stderr + result.stdout
        if re.search(r"\b(E404|E429|E5\d\d|ETIMEDOUT|ECONNRESET|EAI_AGAIN)\b", error):
            raise Pending("registry metadata unavailable")
        raise ValueError("npm view failed; check registry access and package name")
    return record(json.loads(result.stdout), args.package)


def download(url, timeout):
    if not url.startswith("https://registry.npmjs.org/"):
        raise ValueError("use manual verification for other registries")
    try:
        with urlopen(url, timeout=timeout) as response:
            return response.read()
    except HTTPError as error:
        if error.code in (404, 408, 429) or 500 <= error.code < 600:
            raise Pending(f"archive HTTP {error.code}") from error
        raise ValueError(f"archive HTTP {error.code}") from error
    except URLError as error:
        if isinstance(error.reason, (TimeoutError, ConnectionResetError)):
            raise Pending("archive connection interrupted") from error
        raise


def check_archive(data, dist, pack):
    integrity = "sha512-" + base64.b64encode(hashlib.sha512(data).digest()).decode()
    sha1 = hashlib.sha1(data).hexdigest()
    for source, report in (("registry", dist), ("local build", pack)):
        if integrity != report["integrity"] or sha1 != report["shasum"]:
            raise ValueError(f"{source} digest mismatch")
    expected = sorted(("package/" + f["path"], f["size"]) for f in pack["files"])
    with tarfile.open(fileobj=io.BytesIO(data), mode="r:gz") as archive:
        actual = sorted((m.name, m.size) for m in archive if m.isfile())
        if any(not (m.isfile() or m.isdir()) for m in archive) or actual != expected:
            raise ValueError("archive contents differ from approved pack inventory")
        manifest = json.load(archive.extractfile("package/package.json"))
        if (manifest["name"], manifest["version"]) != (pack["name"], pack["version"]):
            raise ValueError("archive package identity mismatch")
    return {"integrity": integrity, "shasum": sha1, "files": len(actual)}


def verify(args, pack):
    if (pack["name"], pack["version"]) != (args.package, args.version):
        raise ValueError("wrong local package or version")
    deadline = time.monotonic() + args.timeout
    delay = 5
    info = None
    reason = "verification deadline exceeded"
    while time.monotonic() < deadline:
        try:
            if info is None:
                info = metadata(args, min(30, deadline - time.monotonic()))
                if info["version"] != args.version:
                    raise ValueError("registry version mismatch")
                head = info.get("gitHead")
                if head and head != args.sha:
                    raise ValueError("gitHead mismatch: " + head)
                dist = info["dist"]
                if any(dist[key] != pack[key] for key in ("integrity", "shasum")):
                    raise ValueError("registry digests differ from approved local build")
                if info["dist-tags"].get(args.tag) != args.version:
                    info = None
                    raise Pending(f"distribution tag {args.tag} does not yet point to {args.version}")
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            data = download(dist["tarball"], min(30, remaining))
            archive = check_archive(data, dist, pack)
            return dict(archive, package=args.package, version=args.version,
                        tag=args.tag, gitHead=head or "unavailable")
        except (Pending, subprocess.TimeoutExpired, TimeoutError, ConnectionResetError) as error:
            reason = str(error) or "read timeout"
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                break
            print(f"Pending: {reason}", file=sys.stderr, flush=True)
            time.sleep(min(remaining, delay))
            delay = min(delay * 2, 60)
    raise Pending(reason)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package")
    parser.add_argument("version")
    parser.add_argument("sha", help="full release commit SHA")
    parser.add_argument("pack", type=Path, help="npm pack --dry-run --json output")
    parser.add_argument("--tag", default="latest", help="expected npm distribution tag")
    parser.add_argument("--timeout", type=int, default=600, help="retry budget in seconds")
    args = parser.parse_args()
    if not re.fullmatch(r"(?:@[\w.-]+/)?[\w][\w.-]*", args.package):
        parser.error("expected an npm package name")
    if not re.fullmatch(r"\d+\.\d+\.\d+(?:[-+][\w.+-]+)?", args.version):
        parser.error("expected an exact version")
    if not re.fullmatch(r"[0-9a-f]{40}|[0-9a-f]{64}", args.sha) or args.timeout <= 0:
        parser.error("expected a full lowercase commit SHA and a positive timeout")
    try:
        pack = record(json.loads(args.pack.read_text(encoding="utf-8")), args.package)
        print(json.dumps(dict(status="verified", **verify(args, pack))))
        return 0
    except Pending as error:
        print(json.dumps(dict(status="pending", reason=str(error))))
        return 2
    except (OSError, ValueError, KeyError, TypeError, AttributeError, tarfile.TarError) as error:
        print(json.dumps(dict(status="error", reason=str(error))))
        return 1


if __name__ == "__main__":
    sys.exit(main())
