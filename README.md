# 清晰回答 Pro · Tidy reply Pro

**萱萱的帅爹（yurfo） · MIT · 免费开源 · DSH `^0.3.0-rc.5`**

把常用的回答偏好保存一次。比较产品时整理成表格，简单问题直接回答，要求只输出代码或 JSON 时优先保留原格式。插件通过系统提示词引导生成，不改写历史消息，不强制渲染。

## 安装

在 DSH 的「插件 → 添加插件」中输入 `github:yurfo/dsh-tidy-reply`，安装并启用。也可在 Web 主机执行：

```sh
dsh plugin --profile web add github:yurfo/dsh-tidy-reply
```

本地目录安装：先在解压后的插件目录运行 `npm install --ignore-scripts`，再通过插件管理器添加该目录。目录链接安装后请勿移动源码或删除依赖。无需 npm 账号，也无需构建客户端。

## 使用

打开 **设置 → 清晰回答 Pro**，选择风格，检查预览，点击「保存设置」。如看不到入口，请确认插件已启用并刷新。要完全停止添加偏好，在「插件 → 已安装」中停用插件。

| 选项 | 说明 |
|---|---|
| 风格 | 简约、商务、专业、精美、自定义；切换不清空其他选项 |
| 自动适应 | 引导模型区分闲聊、编程和分析，不额外调用分类模型 |
| 内容排版 | 标题、表格、装饰性 Emoji 可分别开启；表情频率分三档 |
| 比较与评分 | 星级、进度条、百分制。未给标准时提示补充，依据不足时不打分 |
| 即时预览 | 固定本地示例，不解释自定义文字，非真实生成结果 |
| 配置管理 | JSON 导出包含当前草稿。导入、恢复默认均需再保存。切勿导入不信任的规则 |

## 验证示例

选择星级评分，填写「每满 2 小时一星，上限五星」，保存。在两个新对话中分别询问「比较 A、B、C 的续航，A 10 小时，B 8 小时，C 未公布」。预期形式：

| 型号 | 续航 | 评价 |
|---|---:|---|
| A | 10 小时 | ⭐⭐⭐⭐⭐ |
| B | 8 小时 | ⭐⭐⭐⭐☆ |
| C | （待补充：续航） | 暂不评级 |

再问「只用一个数字回答 2+3」，应优先遵循本次要求，只给出 `5`。

## 隐私与限制

配置适用于当前配置环境中采用标准系统提示词的对话。自定义系统提示词可能覆盖本插件。模型遵循程度因模型及上下文而异。插件不主动访问外部站点、不读取聊天记录、不额外调用模型；设置由 DSH 管理。偏好随提示词发给所选模型，会增加输入用量并可能保留在会话记录中。不要填写敏感信息。只有具备相应权限的连接可管理配置。

## Development

Run `npm ci --ignore-scripts`, `npm test`, then `npm pack`. No client build is required. Tidy reply Pro adds formatting preferences to standard DSH conversations. In Settings → Tidy reply Pro, choose a style and save. Local preview is illustrative. The plugin makes no additional model requests. Preferences enter the prompt; do not enter secrets. Disable under Installed to stop future additions.
