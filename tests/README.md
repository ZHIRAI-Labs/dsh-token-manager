# 测试套件说明（Test suite：不公开源码）Tests are not published

发行版不包含测试源码。本项目的单元测试在发布前运行：`node --test "tests/unit/*.test.mjs"`。
1.4.0 + DSH 0.3 兼容修复已在私有源码树通过 351 项单元测试、typecheck、构建，并在 DSH 0.3.0-rc.4 隔离 profile 中验证插件加载、health/overview/calls/live/settings/auto status API。
