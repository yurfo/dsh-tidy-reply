![清晰回答 Pro｜让 AI 回答一目了然：分层标题、紧凑表格、按标准评分](assets/cover.svg)

# 清晰回答 Pro · Tidy Reply Pro

**给 DeepSeek Harness 的回答设置一套你喜欢的排版。** 比较产品时看表格，问简单问题时直接看答案。保存一次偏好，不必每次开新对话都重新交代。

**[下载 v1.0.0](https://github.com/yurfo/dsh-tidy-reply/releases/download/v1.0.0/dsh-tidy-reply-1.0.0.tgz)**　·　[版本说明](https://github.com/yurfo/dsh-tidy-reply/releases/latest)　·　[反馈问题](https://github.com/yurfo/dsh-tidy-reply/issues)　·　[MIT 开源许可](LICENSE)

## 安装与启用

在 DSH 的 **插件 → 添加插件** 中粘贴下面这行，安装并启用：

```text
github:yurfo/dsh-tidy-reply
```

打开 **设置 → 清晰回答 Pro**，选一种风格，查看本地预览，点击 **保存设置**。如果没有看到入口，请刷新页面并确认插件已启用。兼容版本：`^0.3.0-rc.5`。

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

使用 DSH Web 的用户可在运行服务的机器上执行：

```sh
dsh plugin --profile web add github:yurfo/dsh-tidy-reply
```

本地开发时在源码根目录运行：

```sh
npm ci --ignore-scripts
npm test
npm pack
```

本地目录安装请先安装依赖，再通过插件管理器添加该目录。使用目录链接时请保留源码与依赖。客户端无需另行构建。

</details>

<details>
<summary><strong>English · Quick start</strong></summary>

Tidy Reply Pro adds reusable formatting preferences to standard DeepSeek Harness chats. Install `github:yurfo/dsh-tidy-reply` under **Plugins → Add plugin**, then open **Settings → Tidy reply Pro**. Choose a style, preview it and save. Ratings use a rubric you supply. The comparison above is illustrative, not a benchmark. Preferences are sent with the prompt; no additional model request is made. Never include secrets.

</details>

---

由 [萱萱的帅爹（yurfo）](https://github.com/yurfo) 开发维护 · 免费开源 · [提交建议](https://github.com/yurfo/dsh-tidy-reply/issues/new)
