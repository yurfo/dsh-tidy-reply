**English** · [简体中文](CHANGELOG.zh-CN.md) · [Back to README](README.md)

# Tidy Reply Pro changelog

The entries below describe candidate builds and stable releases. Only tagged releases are published as GitHub Releases.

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
