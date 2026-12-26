[![AgentLoop · 补齐 AI 的遗漏。交付前检查项目文件，发现漏交就提醒 AI 补上。](docs/assets/agentloop.png)](https://moooworkss.github.io/AgentLoop/)

<p align="center">
  <strong><a href="https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.8-preview/AgentLoop-0.9.8-preview-Windows-x64.zip">下载 0.9.8 Windows x64 预览版</a></strong>　 ·　 <a href="https://moooworkss.github.io/AgentLoop/">产品官网与互动演示</a>　 ·　 <a href="#guide">快速接入</a>　 ·　 <a href="https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.8-preview">发布页与校验文件</a>
</p>

## AI 说交齐了，怎么还少一份？

你让 AI 创建对账明细，打开项目却只看到汇总。**AgentLoop 在交付前检查项目里实际生成的文件**，发现漏交时会请求 AI 补交。你可以在本地报告里看到，哪份文件漏了、后来有没有补上。

**先免费试一次。** 在 Windows x64 上解压后双击 `AgentLoop.exe`，点「体验一次漏交检查」。演示程序会在临时目录里模拟漏交和补交，让真实检查器跑完两轮。无需登录或接入项目，不需要网络，也不消耗模型额度。

**接入你的项目。** 建议使用 Codex CLI。按项目授权后，照常向 AI 提需求。无需另填 API 密钥，真实任务和返工可能使用现有模型额度。使用统计和邀请码共享均默认关闭。

<a id="demo"></a>

### 从漏交到复验

| 第一次检查 | 补交后复验 |
| :-- | :-- |
| [![演示发现漏交](docs/assets/demo-098-before.webp)](docs/assets/demo-098-before.webp) | [![本次复验通过](docs/assets/demo-098-after.webp)](docs/assets/demo-098-after.webp) |
| 找到汇总，缺少指定的对账明细。检查器请求补交。 | 找到对账明细，记录复验通过。账目金额仍需核对。 |

[观看 18 秒短片](https://moooworkss.github.io/AgentLoop/#film)　·　[切换两次验收结果](https://moooworkss.github.io/AgentLoop/#example)

> 截图来自 0.9.8 本地演示，短片展示 0.9.6 内测界面，均使用模拟任务。请下载带版本号的客户端 ZIP。GitHub 自动生成的 Source code 和 Code → Download ZIP 只包含文档与网站资源。

<a id="guide"></a>

## 用 Windows 桌面版接入 Codex CLI

1. [下载 0.9.8 ZIP](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.8-preview/AgentLoop-0.9.8-preview-Windows-x64.zip)（约 34 MiB）。需要 Windows x64 和 .NET Framework 4.8，已内置 Node.js。预览包未签名，请核对[发布页的 SHA-256](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.8-preview)。升级旧项目时，先用原版本解除接入。将新版完整解压到项目外的固定目录。
2. 打开 `AgentLoop.exe`，点「接入我的项目」。选择可信的测试项目和 Codex CLI，点击「接入此项目」。程序会在常用位置查找客户端，也可以手动选择。
3. 在该项目中打开 Codex CLI，输入 `/hooks`，核对来源后启用 `UserPromptSubmit` 和 `Stop`。如果看到「查询授权」，核对可执行文件路径后可查询状态。授权仍需本人完成。
4. 开启新的 Codex 会话，点击「复制测试任务」，将任务发给 Codex。自动复制失败时可选中原文按 Ctrl+C。任务会创建一个 JSON 文件，可能消耗模型额度。
5. 观察右侧状态，或点击「刷新状态」，再点「查看验收报告」。**看到本次任务的文件检查记录，才能确认检查已触发。** 如果只有配置或任务开始记录，请检查项目路径和两个钩子是否启用。

确认接入后可以关闭管理窗口，请保留解压目录。移动或卸载前，在右上角「使用统计」中按需关闭或删除统计，再逐个项目点「解除接入」。邀请码共享需另外在 `共享设置.cmd` 中管理。

[保留的 0.9.7 Windows 预览版](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.7-preview)

## 继续使用 0.9.5 命令行版

[下载 0.9.5 命令行版](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.9.5-preview/AgentLoop-0.9.5-preview.zip) · [旧版发布页](https://github.com/MoooWorkss/AgentLoop/releases/tag/v0.9.5-preview) · 需要 Node.js 18+

1. 下载 0.9.5 ZIP，完整解压到自己控制的固定目录。请保留所有文件。在解压目录打开终端，运行 `node --version` 确认可使用 Node.js。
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

## 参与试用反馈

我们想听听经常让 AI 生成或修改文件的人的体验。**先在一个不含敏感内容的小项目里试一次。** 如果你愿意反馈，告诉分享此链接的人三件事就够了。

- 你希望 AI 交付什么？
- 它漏了哪一步，AgentLoop 发现了吗？
- 这次提醒让你少查了一步，还是多耽误了时间？

请私下反馈，不要发送原始工作文件、聊天记录、日志、密钥或邀请码。使用统计和邀请码共享均默认关闭。想参与统计内测，可向邀请人索取项目专属邀请码。拒绝共享也能使用本机验收。

[隐私说明](PRIVACY.md)　·　[版本记录](CHANGELOG.md)　·　[早期 0.8.1 离线体验页（8 个固定场景）](https://github.com/MoooWorkss/AgentLoop/releases/download/v0.8.1-beta/AgentLoop-0.8.1-beta.zip)
