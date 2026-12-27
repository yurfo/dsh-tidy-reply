**English** · [简体中文](CHANGELOG.zh-CN.md) · [Back to README](README.md)

# Tidy Reply Pro changelog

The entries below describe candidate builds and stable releases. Only tagged releases are published as GitHub Releases.

## v1.2.1 — Sidebar access and quick pause

- Restore the missing settings panel on the DSH 0.4 plugin detail page while keeping the legacy Settings entry.
- See the current state in the expanded sidebar. Open Tidy Reply Pro and toggle **Reply formatting and sources** at the top. The change saves immediately and applies to the next reply. Save or discard pending edits first.
- Pausing leaves saved preferences, exports and local sounds available. Use the plugin manager to disable the entire plugin.
- Expand the English and Chinese descriptions with examples, setup instructions and the limits of citation guidance.

## v1.2.0 — DSH 0.4 support and Brief · Light

- Supports DSH `^0.3.0-rc.5 || ^0.4.0-rc.1` without a version exemption. Balanced remains the default.
- **Brief** now uses its own compact rules (939 to 703 characters vs v1.1.0). In a single round of 24 questions on DeepSeek Flash without reasoning or tools, average total tokens fell from 851.0 to 708.4 in Brief mode. This is not a billing or accuracy estimate.
- The brief rule keeps verified ordering, strict-format priority, compact source guidance and the heading/rating fallbacks. It deliberately omits some full source and knowledge-base detail; use Balanced or Detailed when those details matter.
- The settings label is now “Brief · Light”; the feature is still prompt guidance and does not replace retrieval or verification. The UTC time-conversion case remains a known limitation with reasoning disabled.

## v1.1.1 — Internal build included in v1.2.0

- For calculations, comparisons, rankings, probabilities, time and unit conversions, the guidance now asks for the key result table or checkpoints before the conclusion. This addresses cases where the model wrote a wrong comparison in its opening summary and corrected it later.
- Strict-format requests still output only the requested result, without exposing the internal check. Disabling headings now explicitly says not to use Markdown headings; disabling ratings now explicitly avoids proactively applying a rating template.
- Known limitation: the UTC time-conversion case can still be miscalculated with reasoning disabled. This patch fixes the order of evidence and conclusion, not arithmetic ability; it does not claim improved factual accuracy.

## v1.1.0 — Stable release

First stable release of the 1.1 line. It combines configurable reply formatting, optional source attribution guidance, local sound alerts, and bilingual interface and export support.

- Added three detail levels, source policies and display modes, knowledge-base attribution guidance, separate source lists, and narrow-screen formatting guidance.
- Added optional local completion, input-request and error sounds with preview, volume and one custom MP3 or WAV clip. Sounds are off by default and stay in browser storage.
- Added a bilingual settings interface, localized Skill and Markdown exports, English and Chinese documentation and artwork, and the project feedback QQ group card (1029059362).
- Guidance remains prompt-based: it does not replace the agent's tools or verify every claim. Sound playback depends on client events and browser permissions. This release has not yet been fully validated across all fnOS, Docker and desktop setups.

## v1.1.0-rc.5 — Release candidate

- Added a full English guide, dedicated Simplified Chinese guide, localized artwork and bilingual changelogs.
- Added English and Chinese copies of the portable Skill and Markdown rules. Choose one language per agent. Personalized exports follow the DSH interface language and preserve your custom text without translation.

## v1.1.0-rc.4

- Asked the model to list multiple references as separate, left-aligned items rather than a semicolon-separated paragraph. Preserved native references and explicit output formats.

## v1.1.0-rc.3

- Added a GitHub link beside the version. It opens the project page without starring the repository on your behalf.

## v1.1.0-rc.2

- Displayed the build version in Settings. Refined narrow-screen formatting, mixed-source attribution, knowledge-base references and automatic, compact and detailed source layouts.

## v1.1.0-rc.1

- Introduced separate reply, source and sound settings, adjustable detail, optional local alerts and portable exports. Retained support for earlier JSON preferences.

## v1.0.0

- [Initial release](https://github.com/yurfo/dsh-tidy-reply/releases/tag/v1.0.0): reply styles, headings, compact tables, ratings, emoji preferences and JSON backup.
