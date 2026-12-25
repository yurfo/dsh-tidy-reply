![清晰回答 Pro｜让 AI 回答更清晰，更有依据。](assets/cover.svg)

# 清晰回答 Pro · Tidy Reply Pro

**让 AI 回答更清晰，更有依据。**

先看结论，再看依据。简单问题直接答，复杂比较用短表格，重要数据保留可追溯的出处。手机上也能逐条查看来源。

**当前主分支：v1.1.0-rc.4 候选版** · [正式版下载](https://github.com/yurfo/dsh-tidy-reply/releases/latest) · [反馈问题](https://github.com/yurfo/dsh-tidy-reply/issues) · [MIT 许可](LICENSE)

## 选择使用方式

- **DeepSeek Harness**：进入「插件 → 添加插件」，粘贴 `github:yurfo/dsh-tidy-reply` 安装主分支候选版。已有同名插件请先导出偏好，避免重复安装。
- **支持 Skills 的 Agent**：将 [tidy-reply 文件夹](portable/tidy-reply/) 放入目标 Agent 的技能目录，保留 [SKILL.md](portable/tidy-reply/SKILL.md) 文件名，按需使用。
- **通用规则**：复制 [Markdown 常驻规则](portable/tidy-reply.md) 到自定义指令中。

同一 Agent 建议只用一种方式。Skill 和通用规则只包含回答偏好，不包含设置面板和提示音。喜欢这个项目？欢迎在仓库顶部点 **☆ Star**。

## DSH 使用指南

- **回答偏好**：在「导入导出与重置」里导入旧版 JSON、导出规则片段或 SKILL.md。后者需放入 tidy-reply 文件夹并按目标 Agent 的指引安装。建议只用一种方式，避免重复注入。
- **信息溯源**：默认智能，可选严格或随宿主。只引导模型使用已有材料和工具，不验证链接、不另建搜索服务。实际联网可能产生费用。
- **提示音**：按设备选择开启，受客户端事件接口、自动播放策略和页面生命周期限制。使用其他通知插件时建议关闭相同事件。声音设置不进入模型或排版备份。

提醒默认关闭。先点试听，在当前浏览器开启声音，按事件选择水晶清响、柔和轻叩或低声回落。可在当前浏览器同源存储中保留一个 MP3/WAV（≤1 MiB，≤10 秒），导入后在各事件中选择“自定义”。清除站点数据会清除声音设置与音频。同站点其他标签页共享此设置；勿导入私密录音。

完成和报错只处理客户端仍保留连接的普通会话新增回合，停止不作成功处理；确认提醒识别新出现的审批、提问和计划审核。未连接、页面休眠或后台播放被阻止时可能漏报。多标签去重为尽力而为。实际支持范围以各端验证为准，尚未完成飞牛、Docker、PC 三端验收。

打开 **设置 → 清晰回答 Pro**，选一种风格，查看本地预览，点击 **保存回答与溯源**。如果没有看到入口，请刷新页面并确认插件已启用。兼容版本：`^0.3.0-rc.5`。

## 同一个问题，两种读法

![安装前后排版示意：同一段续航说明整理为结论和表格。A 续航 10 小时，B 为 8 小时，C 未公布，暂不评分。](assets/comparison.svg)

> 这是用虚构数据制作的排版示例，不是实测截图。插件通过提示词引导模型，不强制重排回答。实际效果随模型、问题和设置而变化。

**自己试试：** 在设置里选「星级」，把评分标准填为「续航每满 2 小时得一星，最高五星」。保存后新建对话，发送：

```text
比较三款耳机的续航：A 为 10 小时，B 为 8 小时，C 未公布。
```

再问「只用一个数字回答 2+3」。这次不需要标题、表格或评分，预期只得到 `5`。

## 按自己的习惯调整

| 想要的效果 | 在设置中调整 |
| :--- | :--- |
| 日常简答、写汇报或做分析 | 在简约、商务、专业、精美、自定义五种风格间切换 |
| 代码保持原样，分析先给结论 | 开启「自动适应对话场景」，由模型根据问题判断 |
| 表格更紧凑、装饰更少 | 分别控制标题、表格和 Emoji；表情频率可选少量、适中、丰富 |
| 按自己的标准比较 | 选星级、进度条或百分制。有标准才评分，缺少依据时标明缺项 |
| 看看设置如何影响版式 | 即时预览用固定示例，不调用模型，也不解释自定义文字 |
| 更换设备或分享偏好 | 导出 JSON；导入和恢复默认只改草稿，确认后再保存 |

## 隐私与边界

无需额外 API 密钥，也不额外发起模型请求。插件本身不主动访问外部站点或读取聊天历史。**排版偏好会随提示词发送给当前模型**，占用少量输入额度，并可能留在会话记录中。不要填写敏感信息，导入他人配置后请先检查文字。

偏好适用于当前配置下采用标准系统提示词的对话。完全替换系统提示词的预设可能不生效。在 **插件 → 已安装** 中停用后，插件不再添加偏好，也不会改写已有回答。

<details>
<summary><strong>命令行安装与本地开发</strong></summary>

本地开发时在源码根目录运行：

```sh
npm ci --ignore-scripts
npm run build
npm test
npm pack
```

本地目录安装请保留源码与依赖。修改规则、设置或声音源码后重新构建，不直接编辑生成的客户端文件。

</details>

<details>
<summary><strong>English · Quick start</strong></summary>

Install `github:yurfo/dsh-tidy-reply` in a test profile for the release candidate. Open **Settings → Tidy reply Pro**. Choose a style and source policy, then save. Preferences are sent with the prompt; never include secrets. Search may incur charges. Sounds are optional and local to this client.

</details>

---

由 [萱萱的帅爹（yurfo）](https://github.com/yurfo) 开发维护 · 免费开源 · [提交建议](https://github.com/yurfo/dsh-tidy-reply/issues/new)
