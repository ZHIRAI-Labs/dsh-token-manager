# ControlX 智控引擎

DeepSeek Harness 的用量与成本面板，附带可逆的上下文压缩。

<p>
  <a href="https://zhirai.cloud/#work/dsh-token-manager"><img src="https://img.shields.io/badge/project-zhirai.cloud-0b7285" alt="project"></a>
  <a href="https://github.com/ZHIRAI-Labs/dsh-token-manager/releases"><img src="https://img.shields.io/badge/version-v1.5.4-2f9e44" alt="version"></a>
  <img src="https://img.shields.io/badge/license-Custom-868e96" alt="license">
  <img src="https://img.shields.io/badge/access-free-1971c2" alt="access">
</p>

> 项目主页：https://zhirai.cloud/#work/dsh-token-manager · [更新记录](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases) · [English](README.md)

ControlX 智控引擎是挂在 DeepSeek Harness 上的一个插件，把每次模型调用的 token 账记清楚：输入、缓存读、缓存写、输出分开记，还能按会话和任务拆开看。

它不只报一个总数，而是用 15 条规则挑出上下文里的浪费，比如重复读取、无用的工具结果。压缩是可逆的，压完能还原回来。

![ControlX 智控引擎](docs/screenshots/annotated-02-after.png)

## 功能特性

- 调用账本：输入 / 缓存读 / 缓存写 / 输出分项记账
- 成本分析：缓存命中、用量趋势、按会话与任务拆分
- 上下文压缩 2.0：Shell 输出、JSON、Markdown、diff、构建与测试结果都能结构化压缩
- 全程本地运行，只在启动时做一次 npm 版本检查

## 环境要求

| 项 | 要求 |
| --- | --- |
| 支持平台 | DeepSeek Harness / Node.js |
| 技术栈 | Node.js / SQLite |
| DeepSeek Harness | 0.2.x – 0.3.x（已在 0.3.0-rc.4 上验证） |
| Node.js | 24.x（当前验证环境） |
| 数据存储 | 本地 SQLite + Blob，不需要外部数据库 |
| API Key | 不需要额外配置 |
| 网络 | 只在启动时检查版本，其余离线可用 |

## 安装

1. **从 npm 安装** — 官方发布渠道，装进你正在用的 profile。

   ```bash
   dsh plugin --profile <profile> add dsh-token-manager@1.5.5
   ```

2. **或者从 GitHub 装**

   ```bash
   dsh plugin --profile <profile> add github:ZHIRAI-Labs/dsh-token-manager
   ```

3. **或者用本地文件装**

   ```bash
   dsh plugin --profile <profile> add file:<本地插件路径>
   ```

4. **重启 profile** — 重启后在插件页就能看到用量面板。

## 使用

- 不想自己编译：直接下 [发布包](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases/download/v1.3.3/dsh-token-manager-1.3.3.zip)
- 运行环境：DeepSeek Harness / Node.js
- 重启后在插件页就能看到用量面板。

## 常见问题

**Q：旧版本要不要升级？**

v1.5.2 及更早的版本建议升到 v1.5.3 以上。旧版的 AUTO 推理档位切换会打乱 DeepSeek 的提示缓存，缓存命中率掉下来反而更费 token；1.5.3 起已经移除 AUTO 切换，推理档位交回官方选择器。

**Q：要另外配 API Key 吗？**

不需要，用的就是 Harness 现有的模型配置。

**Q：数据会上传到哪？**

都在本地 SQLite 和 Blob 里，除了启动时查一次版本，不联网。

## 更新记录

| 版本 | 日期 | 内容 |
| --- | --- | --- |
| `v1.5.5` | 2026-12-23 | 上下文压缩 2.0 覆盖 diff 与构建日志 |
| `v1.5.4` | 2026-12-14 | 成本面板支持按会话拆分 |
| `v1.5.3` | 2026-12-02 | 移除 AUTO 推理档位切换 |

完整记录见 [Releases](https://github.com/ZHIRAI-Labs/dsh-token-manager/releases)。

## 已知问题

- 最新版还没有挂发布产物，可下载的仍是 v1.3.3 的包

## 许可

Custom (see LICENSE)

## 作者与联系

智睿工作室（ZHIRAI Studio）· <https://zhirai.cloud> · [全部作品](https://zhirai.cloud/#works)

## 更多文档

- [STANDARD.md](STANDARD.md)
- [docs/INSTALL.md](docs/INSTALL.md)
- [docs/CONFIG.md](docs/CONFIG.md)
- [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
- [docs/MARKET.md](docs/MARKET.md)
- [CHANGELOG.md](CHANGELOG.md)
