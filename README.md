**English** · [简体中文](README.zh-CN.md)

![Tidy Reply Pro — Clear answers. Traceable sources.](assets/cover.svg)

# Tidy Reply Pro

**Clear answers. Traceable sources.**

Verify the key numbers first, then give the conclusion. Simple questions can still get a one-line answer; calculations and comparisons show the key results before the conclusion. Compare options in a compact table, and follow important claims back to their sources.

**v1.2.1 · Sidebar access and quick pause** — [Changelog](CHANGELOG.md) · [Latest stable release](https://github.com/yurfo/dsh-tidy-reply/releases/latest) · [Report an issue](https://github.com/yurfo/dsh-tidy-reply/issues) · [MIT](LICENSE)

## Choose one way to use it

| What you want | How to start |
| --- | --- |
| Settings, previews and optional sounds in DeepSeek Harness | [Install the DSH plugin](#install-the-dsh-plugin) |
| On-demand guidance for a compatible agent | Copy the entire [tidy-reply folder](portable/tidy-reply/) into your agent’s skills directory. Keep the filename [SKILL.md](portable/tidy-reply/SKILL.md). |
| Always-on preferences without a plugin | Paste the [Markdown rules](portable/tidy-reply.md) into your custom instructions. |

Use one method per agent to avoid duplicate instructions. The Skill and Markdown versions contain reply guidance only. Prefer Chinese instructions? Use the [Chinese Skill](portable/zh-CN/tidy-reply/) or [Chinese rules](portable/zh-CN/tidy-reply.md) **instead** of the English version.

## Install the DSH plugin

1. In **Plugins → Add plugin**, enter the repository spec below.

   ```text
   github:yurfo/dsh-tidy-reply
   ```

2. Enable the plugin. Open **Tidy Reply Pro** in the sidebar or **Plugins → Installed → Tidy Reply Pro**. The **Reply formatting and sources** switch saves immediately. Turning it off pauses the rules without changing saved preferences or local alerts. Use the plugin manager to disable the entire plugin.
3. Pick a reply style and source policy, then select **Save replies & sources**. The version appears beside the title.

**Upgrading?** Export your preferences as JSON first. Avoid loading two copies of the plugin. The declared DSH version range is `^0.3.0-rc.5 || ^0.4.0-rc.1`. This release has not yet been fully validated across all fnOS, Docker and desktop setups.

### What changes in a reply?

![Illustrative comparison: Headphones A last 10 hours and B last 8 hours. C has no published figure and is not rated.](assets/comparison.svg)

Try **Stars** with the rubric “One star per two full hours, up to five stars.” Save, then ask:

> Compare three headphones by battery life: A lasts 10 hours, B lasts 8 hours, and C has no published figure.

A and B can be rated. C should be marked as missing evidence, not given zero stars. Now ask “Answer 2 + 3 with a single digit.” You should get `5`, without a heading or a table. The example is fictional, not a benchmark or a screenshot. Actual output depends on the model.

## Settings

- **Replies:** Choose a style and level of detail. **Brief · Light** uses a shorter rule set to reduce input tokens; choose Balanced or Detailed when you need the full source and knowledge-base guidance. Adjust headings, tables, emoji and ratings. Layout preview uses a fixed sample without a model call. It does not interpret custom instructions.
- **Sources:** Ask for citations when relevant (default), require support for each key fact, or defer to the host. Automatic display favors existing native citations. Compact groups references at the end. Detailed uses numbered references. Multiple sources are listed separately for narrow screens.
- **Sounds:** Off by default. Preview a tone, then enable alerts for completion, requests for input or errors. Import one MP3 or WAV file (up to 1 MiB and 10 seconds) and select **Custom** for each event that should use it.

### Language and exports

The interface follows DSH’s active language, with English and Simplified Chinese translations. The host sends one set of Chinese instructions, not both languages. These instructions ask the model to follow the user’s language and explicit formatting requests, regardless of the interface language.

Use **Import, export & reset** to transfer preferences, including older JSON backups. Import and reset replace both drafts; review before saving. Personalized Skill and Markdown exports follow the interface language (English or Chinese). Your custom text and rating criteria are not translated. Only enabled ratings include your rubric in the exported instructions. Outer whitespace is trimmed. Use JSON for a full reply and source settings backup.

## Feedback & community

Questions, suggestions or usage feedback? Join the Chinese-language QQ group for this project.

**QQ group: 1029059362** · [Open an issue on GitHub](https://github.com/yurfo/dsh-tidy-reply/issues)

<img src="assets/qq-group.png" alt="QQ group 1029059362 feedback QR code" width="360">

Scan the QR code in QQ, or search for the group number. GitHub Issues are welcome in English or Chinese.

## Privacy and limitations

- Preferences are sent to your model as prompt text, consume input tokens and may remain in session records. Exports can include your custom text and rating criteria. Never enter secrets. Review imported text before saving.
- The plugin adds no separate model call, search service or fact checker. It asks the model to use available evidence, not to search just to fill a source list. The agent’s own tools may incur charges. Check critical sources yourself.
- Presets that replace the standard system prompt may bypass these preferences. Disabling the plugin stops future injection and does not rewrite earlier replies.
- Sounds and the custom clip stay in browser storage for the current site, outside prompts and exports. Clearing site data removes them. Do not use private recordings. Connected sessions, browser autoplay rules, background tabs and other notification plugins can affect playback. A stopped turn is not treated as successful.

## Build from source

Run from the repository root:

```sh
npm ci --ignore-scripts
npm run build
npm test
npm pack
```

Rebuild after editing the source rather than editing the generated client directly. Keep the source and dependencies in place if you install a linked directory.

Maintained by [萱萱的帅爹 (yurfo)](https://github.com/yurfo). If this project helps you, give it a **Star** on [GitHub](https://github.com/yurfo/dsh-tidy-reply).
