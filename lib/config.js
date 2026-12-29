/**
 * Configuration constants for AI Skills
 * Single source of truth for version management
 */

import path from 'path';
import os from 'os';
import { readFileSync } from 'fs';

// Read package.json version dynamically
let packageVersion = '1.0.0';
try {
  const packagePath = new URL('../package.json', import.meta.url);
  const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
  packageVersion = pkg.version;
} catch {
  // Use default version if package.json not found
}

// Version management
export const PACKAGE_VERSION = packageVersion;

// Repository configuration
export const REPO_URL = 'https://github.com/macCesar/aiskills';
export const REPO_RAW_URL = 'https://raw.githubusercontent.com/macCesar/aiskills/main';
export const REPO_API_URL = 'https://api.github.com/repos/macCesar/aiskills';

// Skills to install
export const SKILLS = [
  'app-compliance',
  'articulos-de-blog',
  'audit-codebase',
  'handoff',
  'humaniza',
  'laravel-security-sweep',
  'npm-supply-chain',
  'refactoring-ui',
  'repo-release',
  'seo-launch',
  'session-log',
  'stitch-showcase',
  'store-listing-optimization',
  'store-screenshots',
  'technical-demo-videos',
  'template-to-blade',
  'vscode-extension-dev',
];

export const SKILL_ALIASES = Object.freeze({});
// Migration only. Retired names are never installed or accepted as aliases.
export const SKILL_RENAMES = Object.freeze({
  'release': 'repo-release',
});
// Only known package copies and managed links may be replaced.
export const PRE_ALIAS_DIGESTS = {
  'repo-release': [
    '5b1c2dff75b608723ed5936a014e804e1d973792910bdadfe61146f7fdfc2125', // v1.34.0
    '6300c77bca2f08f5b95426aae454b6c8165fd6afa233bcdd92387fa1683d1c22', // v1.33.0
    'a26db3c8142287b0efd0d5c7ec2a344275f6991b656d4267507642235a95e97f', // v1.32.0
  ],
  'release': [
    'be029b7156c06fbf7d8177cbb1e83ec29c247d47756700540b0aa6f58755ba61', // v1.34.0
    'dbbb4c6f5252039757cf5fecd6a11c88e2a64ea8b151db4fb870a8dee6505cb5', // v1.32.0
    '076b889a357694aa77d8f579f4e006ce908e254a5be290ca5a6bd05e19b17856',
    '8fa9a1abdce298aa8aea44d6ff96b32da5d4f2fb2eba368a8318969ac4261b9f',
  ],
};

// Legacy skills to remove during updates/uninstall
export const LEGACY_SKILLS = Object.keys(SKILL_RENAMES);

// Slash commands to install (Claude Code only — copied to ~/.claude/commands/)
export const COMMANDS = [];

// Legacy commands to remove during updates/uninstall
export const LEGACY_COMMAND_DIGESTS = {
  release: [
    '167e98df066dc416a97435aa299cedcc28935d45c0222206b091d8f59bfe514a',
    '5c703e054c8a9979baf3908601cbf4971e19383dca00f528ac3f26b16cb2d157',
    '5d4dbfc60e5a1f68c2dfb696a90ed2fda76810d914c904e7603c9f545d2e918a',
    'eb98e4c92933671942c1e69c4013a1167ce8e204098537699e357dbf13be6377',
    'b6abe396842e36c2c796c9d3b17b3717c857bbc9ccb7af192320a1f142a19ca0',
    '2612fdbf6a26b4e059fc215ee45c5ad481e989728f6584afb741ae83c6b10c63',
    'ca36a210eb69decce3c9854abed7bde1c4dda440af6e7355bbd5f51aa9e85e77',
  ],
};
export const LEGACY_COMMANDS = ['release'];

// Cache/config directory
export const getConfigDir = () => path.join(os.homedir(), '.aiskills');

// Directory paths
export const getAgentsDir = (baseDir = os.homedir()) => path.join(baseDir, '.agents');
export const getAgentsSkillsDir = (baseDir = os.homedir()) => path.join(getAgentsDir(baseDir), 'skills');
export const getClaudeSkillsDir = (baseDir = os.homedir()) => path.join(baseDir, '.claude', 'skills');
export const getClaudeCommandsDir = (baseDir = os.homedir()) => path.join(baseDir, '.claude', 'commands');
export const getGeminiSkillsDir = (baseDir = os.homedir()) => path.join(baseDir, '.gemini', 'skills');
export const getCodexSkillsDir = (baseDir = os.homedir()) => path.join(baseDir, '.codex', 'skills');

// Name of the Claude marketplace and plugin where this CLI publishes itself.
// Used to detect when a skill is already installed via the marketplace plugin
// and avoid creating a duplicate symlink in ~/.claude/skills/.
export const CLAUDE_PLUGIN_MARKETPLACE = 'maccesar-aiskills';
export const CLAUDE_PLUGIN_NAME = 'aiskills';
export const getClaudePluginSkillsPath = (baseDir = os.homedir()) =>
  path.join(baseDir, '.claude', 'plugins', 'cache', CLAUDE_PLUGIN_MARKETPLACE, CLAUDE_PLUGIN_NAME);

// The key Claude Code writes under "enabledPlugins" when the plugin is installed.
export const CLAUDE_PLUGIN_KEY = `${CLAUDE_PLUGIN_NAME}@${CLAUDE_PLUGIN_MARKETPLACE}`;

// Where Claude Code records which plugins are enabled. Both files are consulted
// because the local variant overrides the shared one, and either may carry the
// entry depending on how the plugin was installed.
export const getClaudeSettingsPaths = (baseDir = os.homedir()) => [
  path.join(baseDir, '.claude', 'settings.json'),
  path.join(baseDir, '.claude', 'settings.local.json'),
];

// AI platform detection
//
// Only platforms that need aiskills-managed symlinks appear here.
// Gemini CLI and Codex CLI auto-discover skills from the canonical
// ~/.agents/skills/ per the agentskills.io standard, so creating
// platform-specific symlinks at ~/.gemini/skills/ or ~/.codex/skills/
// would be redundant — and in Gemini's case actively harmful, since it
// reads both locations and reports "Skill conflict detected" warnings
// when the same skill exists in both.
export const getPlatforms = (baseDir = os.homedir()) => [
  {
    name: 'claude',
    displayName: 'Claude Code',
    skillsDir: getClaudeSkillsDir(baseDir),
    configDir: path.join(baseDir, '.claude'),
  },
];

// API configuration
export const GITHUB_API_HEADERS = {
  Accept: 'application/vnd.github.v3+json',
  'User-Agent': 'aiskills',
};

export default {
  PACKAGE_VERSION,
  REPO_URL,
  REPO_RAW_URL,
  REPO_API_URL,
  SKILLS,
  SKILL_ALIASES,
  SKILL_RENAMES,
  LEGACY_SKILLS,
  COMMANDS,
  LEGACY_COMMANDS,
  getConfigDir,
  getAgentsDir,
  getAgentsSkillsDir,
  getClaudeSkillsDir,
  getClaudeCommandsDir,
  getGeminiSkillsDir,
  getCodexSkillsDir,
  CLAUDE_PLUGIN_MARKETPLACE,
  CLAUDE_PLUGIN_NAME,
  CLAUDE_PLUGIN_KEY,
  getClaudePluginSkillsPath,
  getClaudeSettingsPaths,
  getPlatforms,
  GITHUB_API_HEADERS,
};
