# 版本记录

## [0.9.8 · Windows x64 公开预览版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.8-preview)

**第一次使用，先点「体验一次漏交检查」。** 本地演示会创建临时示例文件，故意漏交一份明细，再由演示程序补交。你可以看到真实检查器如何发现问题、复验并生成报告。全程无需登录、联网或消耗模型额度。

[下载 Windows x64 ZIP](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.8-preview/AgentLoop-0.9.8-preview-Windows-x64.zip) · [SHA-256 校验文件](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.8-preview/AgentLoop-0.9.8-preview-Windows-x64.sha256) · [图文指南](https://github.com/MoooWorkss/AgentLoop#guide)

### 这次更新了什么

- 自动查找常用位置的 AI 客户端。检测到受支持的 Codex 可执行文件时，可以查询两个项目钩子的授权状态。需要你本人审核和启用。
- 界面分别显示配置、任务触发和文件检查状态。自动复制失败会选中任务原文，方便手动复制。
- 新版验收报告展示问题和复验结果。本地演示独立保存，不计入真实项目或使用统计。
- 使用统计默认关闭。自愿开启后改为后台发送，失败可重试，可查看最近确认时间。[隐私说明](https://github.com/MoooWorkss/AgentLoop/blob/main/PRIVACY.md)

### 安装与升级

需要 Windows x64 和 .NET Framework 4.8，已内置 Node.js。预览包未签名，请下载带版本号的 ZIP 并核对 SHA-256。GitHub 自动生成的 Source code 压缩包仅包含公开文档和官网。

旧项目先用原版解除接入。将新版完整解压到项目外的固定目录，双击 `AgentLoop.exe`。如需接入项目，建议先用 Codex CLI，在项目中通过 `/hooks` 核对并启用 `UserPromptSubmit` 和 `Stop`，开启新会话并发送测试任务。看到文件检查记录后再确认接入生效。

真实任务和返工可能使用你的模型额度。Gemini CLI 与 Google Antigravity 为实验适配，仅验证了模拟事件。文件存在性复验无法判断金额或业务逻辑是否正确。

ZIP SHA-256  `f9cb16442ae7da5d4a7a17a63feea422554a24bcc3679c763e2e4bf6299c8991`

[0.9.7 Windows 版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.7-preview) · [0.9.5 命令行版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.5-preview)

## [0.9.7 · Windows x64 公开预览版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.7-preview)

AgentLoop 0.9.7 将项目接入、运行状态和本地验收报告放进同一个 Windows 窗口。首次启动可以选择是否分享使用统计。拒绝不影响验收。

- Windows x64，需要 .NET Framework 4.8，内置 Node.js。预览包未签名，请从本页下载并核对 SHA-256。
- 先在旧版解除接入，再把新版完整解压到项目外的固定目录。打开 `AgentLoop.exe`，选择可信项目和客户端，点击「接入此项目」。
- 用 Codex CLI 的 `/hooks` 核对并启用 UserPromptSubmit 和 Stop，开启新会话。运行测试任务后刷新状态，查看报告确认文件检查是否触发。Gemini CLI 和 Antigravity 仍为实验适配。
- 验收规则沿用0.9.6 内测版。检测到支持的异常时最多请求一次修正，由客户端决定是否执行，可能消耗现有模型额度。文件存在和结构检查不能代替业务复核。
- 可选使用统计适用于当前系统用户通过本解压目录接入的所有项目，无需邀请码，按随机标识关联近 30 个 UTC 日的汇总。可在「使用统计」关闭或删除。项目邀请码共享另行管理。

[隐私说明](https://github.com/MoooWorkss/AgentLoop/blob/main/PRIVACY.md) · [保留的 0.9.5 命令行版](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.5-preview/AgentLoop-0.9.5-preview.zip)

## [0.9.5 · 公开预览版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.5-preview)

- 从固定场景体验扩展到本地项目。按项目接入 Codex CLI，支持在任务开始时提醒、结束时检查文件，发现部分异常后最多追加一次修正请求。
- 新增本地验收报告，记录复验结果、误报与漏检。可选项目文件清单适合明确的多文件交付。
- 新增由参与者主动开启的项目统计共享，支持预览、关闭和请求删除。详见[试用数据说明](PRIVACY.md)。
- Gemini CLI 和 Google Antigravity 适配仅完成事件模拟。自动检查无法保证业务正确、图纸合规或阻止所有错误交付。

[下载客户端 ZIP](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.5-preview/AgentLoop-0.9.5-preview.zip)

## [0.8.1 · 公开测试版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.8.1-beta)

- 8 个固定场景，支持规则选择和数字作答。
- 可跳过不确定的场景，可查看和下载本次记录。
- 在电脑上解压后用浏览器离线运行，无需注册。
- [下载体验包](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.8.1-beta/AgentLoop-0.8.1-beta.zip)（ZIP，约 9 KB）。
