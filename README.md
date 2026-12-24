# ControlX

Token usage and cost panel for DeepSeek Harness, with reversible context compression.

<p>
  <a href="https://zhirai.cloud/#work/dsh-token-manager"><img src="https://img.shields.io/badge/project-zhirai.cloud-0b7285" alt="project"></a>
  <a href="https://github.com/ZHIRAI-Labs/dsh-token-manager/releases"><img src="https://img.shields.io/badge/version-v1.5.4-2f9e44" alt="version"></a>
  <img src="https://img.shields.io/badge/license-Custom-868e96" alt="license">
  <img src="https://img.shields.io/badge/access-free-1971c2" alt="access">
</p>

> Project page: https://zhirai.cloud/#work/dsh-token-manager · [Releases](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases) · [中文文档](README.zh-CN.md)

ControlX is a DeepSeek Harness plugin that keeps a per-call token ledger: input, cache read, cache write and output are tracked separately, and can be split by session and task.

Instead of a single total it runs 15 rules to find wasted context, such as repeated reads or unused tool results. Compression is reversible.

![ControlX](docs/screenshots/annotated-02-after.png)

## Features

- Token ledger: input / cache read / cache write / output accounted separately
- Cost analysis: cache hit rate, usage trends, split by session and task
- Context Compression 2.0: structured compression for shell output, JSON, Markdown, diffs, build and test logs
- Runs fully local; only one npm version check at startup

## Requirements

| Item | Requirement |
| --- | --- |
| Platforms | DeepSeek Harness / Node.js |
| Stack | Node.js / SQLite |
| DeepSeek Harness | 0.2.x – 0.3.x (verified on 0.3.0-rc.4) |
| Node.js | 24.x (verified environment) |
| Storage | Local SQLite + Blob, no external database |
| API key | No extra configuration |
| Network | Version check at startup only; offline otherwise |

## Install

1. **Install from npm** — Official channel; installs into the profile you are using.

   ```bash
   dsh plugin --profile <profile> add dsh-token-manager@1.5.5
   ```

2. **Or install from GitHub**

   ```bash
   dsh plugin --profile <profile> add github:ZHIRAI-Labs/dsh-token-manager
   ```

3. **Or from a local folder**

   ```bash
   dsh plugin --profile <profile> add file:<local-plugin-path>
   ```

4. **Restart the profile** — The usage panel shows up on the plugin page after restart.

## Usage

- Skip the build: grab the [release package](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases/download/v1.3.3/dsh-token-manager-1.3.3.zip)
- Runs on: DeepSeek Harness / Node.js
- The usage panel shows up on the plugin page after restart.

## FAQ

**Q: Should I upgrade from an older version?**

v1.5.2 and earlier should move to v1.5.3 or newer. The old AUTO reasoning switch disturbed DeepSeek prompt caching and lowered the cache hit rate; since 1.5.3 the reasoning effort is back on the official selector.

**Q: Do I need a separate API key?**

No. It uses the model configuration already present in Harness.

**Q: Where is the data stored?**

Local SQLite and Blob only. Nothing is uploaded; the only network call is the startup version check.

## Changelog

| Version | Date |
| --- | --- |
| `v1.5.5` | 2026-12-23 |
| `v1.5.4` | 2026-12-14 |
| `v1.5.3` | 2026-12-02 |

Full history and assets: [Releases](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases).

## Known issues

- The newest versions do not ship release assets yet; the downloadable package is still v1.3.3.

## License

Custom (see LICENSE)

## Author & Contact

ZHIRAI Studio · <https://zhirai.cloud> · [All works](https://zhirai.cloud/#works)

## More documentation

- [STANDARD.md](STANDARD.md)
- [docs/INSTALL.md](docs/INSTALL.md)
- [docs/CONFIG.md](docs/CONFIG.md)
- [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
- [docs/MARKET.md](docs/MARKET.md)
- [CHANGELOG.md](CHANGELOG.md)
