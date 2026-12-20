# AgentLoop · AI 交付验收助手

**AI 说「已完成」，文件真的交齐了吗？**

你让 AI 创建一份订单文件。它回复「已保存」，但文件没有生成，或者只写了一半。AgentLoop 在项目里检查实际交付结果，发现支持范围内的异常时，最多请求 AI 再修正一次。你可以在本地报告里看到哪里出了问题、有没有复验，以及哪些地方还需要自己看。

**[下载 0.9.5 公开预览版（ZIP，约 32 KB）](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.5-preview/AgentLoop-0.9.5-preview.zip)**　·　[发布页及校验文件](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.5-preview)　·　[隐私说明](PRIVACY.md)　·　[版本记录](CHANGELOG.md)

免费试用，无需邀请码或另填模型 API 密钥。需要 Node.js 18 或以上版本和支持项目钩子的本地 AI 客户端。自动修正会使用你现有的模型额度。

## 首批试用招募

我们想听听经常让 AI 生成或修改文件的人的体验。**先在一个不含敏感内容的小项目里试一次。** 如果你愿意反馈，告诉分享此链接的人三件事就够了。

- 你希望 AI 交付什么？
- 它漏了哪一步，AgentLoop 发现了吗？
- 这次提醒让你少查了一步，还是多耽误了时间？

请私下反馈，不要发送原始工作文件、聊天记录、日志、密钥或邀请码。项目统计共享默认关闭。想参与统计内测，可向邀请人索取项目专属邀请码。拒绝共享也能使用本机验收。

## 先用 Codex CLI 试一次

1. 下载上方 ZIP，完整解压到自己控制的固定目录。请保留所有文件。在解压目录打开终端，运行 `node --version` 确认可使用 Node.js。
2. 选择一个已有的测试项目，把下面的示例路径换成它的绝对路径。第一条预览改动，第二条写入项目配置。已有配置会先备份。

```powershell
node install.cjs codex "D:\MyProject"
node install.cjs codex "D:\MyProject" --apply
```

3. 在 Codex CLI 中打开该项目，使用 `/hooks` 检查来源和命令。确认可信后启用 `UserPromptSubmit` 和 `Stop`，开启新会话。确保根目录没有同名文件，再发送下面的任务。

> 创建 receipt.json，写入 3 张单价为 14 元的票据，只保留数量 count 和总额 total 两个数字字段。

4. 任务结束后，回到安装包目录运行下面的命令，再用浏览器打开测试项目里的 `.agentloop-local/Insights.html`。

```powershell
node install.cjs codex "D:\MyProject" --status
```

**怎样判断接入成功？** 状态应显示同一任务的开始和结束记录已匹配，报告中应有这次任务。文件能解析只说明格式符合要求，例子中的数量 3 和总额 42 仍要另行核对。

<details>
<summary>其他客户端、更新与卸载</summary>

- Gemini CLI 和 Google Antigravity 的项目配置适配处于实验阶段。把命令里的 `codex` 分别换成 `gemini` 或 `antigravity`。这两项做过事件模拟，仍需在你的客户端验证。普通聊天网页不会自动加载这些配置。
- 每个项目分别设置。升级或移动安装目录之前，先在旧目录执行下方移除命令，再从新目录安装。
- 卸载前如果开启过统计共享，请先运行 `共享设置.cmd` 关闭共享，或按提示请求删除在线数据。移除钩子不会清除验收历史。

```powershell
node install.cjs codex "D:\MyProject" --remove
```

</details>

## 这个版本能检查什么？

| 你关心的问题 | 当前支持范围 |
| --- | --- |
| 指定文件没交 | 识别部分以“创建”等词开头的指令，跟踪一个此前不存在的根目录文件。多文件任务可预先准备 `agentloop.files.json` 清单。 |
| 文件打不开 | 检查 JSON 解析、部分文件空内容、PNG 和 PDF 结构、Office 和 ZIP 的容器标记，筛查部分 ASCII DXF 圆和圆弧半径异常。 |
| 返工有没有效果 | 对支持的检查项记录复验结果。客户端可以不执行修正，复验失败也可能结束任务。 |
| 相同问题反复出现 | 结合本项目近期的异常和主动反馈，给当前 AI 补充复核提示。 |

**使用边界**　文件能打开也可能交错内容。表格公式、业务逻辑、图纸尺寸和设计意图仍需专业复核。扫描有文件数量和大小限制，未覆盖的内容不能视为通过。完整限制及可选清单写法见包内 `使用说明.txt`。

只想体验早期的 8 个固定场景？[下载 0.8.1 离线体验页](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.8.1-beta/AgentLoop-0.8.1-beta.zip)。GitHub 的 Source code 和 Code → Download ZIP 只包含项目说明，请从发布页下载带版本号的客户端压缩包。
