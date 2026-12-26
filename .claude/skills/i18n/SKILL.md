---
name: i18n
description: Translations - useTranslation, locale files in src/i18n/locales, plural forms per language, level / chapter / speaker keys. Use when adding or changing any UI text or translation key.
---

- UI text always goes through `const { t } = useTranslation()` (`react-i18next`). Add every key to every `src/i18n/locales/*.json` (de, en, es, fr, id, it, ja, ko, pt, ru, tr, uk, zh).
- Plural suffixes per locale:
  - ja / ko / zh / id: `_other` only
  - en / de / tr: `_one` / `_other`
  - es / pt / fr / it: `_one` / `_many` / `_other`
  - uk / ru: `_one` / `_few` / `_many` / `_other`
- Level JSON and chapter names hold i18n keys, not text: level `name` and scene `message` live under `levels.<chapterId>.<levelId>.*`, chapter names under `levels.<chapterId>.name`, scene speakers under `speakers.*`. Translate them where they're shown with `t(key as TranslationKey)` (`@/i18n`); `defineLevel` warns in dev about keys missing from `en.json`.
- Render text with `Text` from `@/components` (`@/components/ui/Text` inside `src/components/`), never from `react-native`: it caps the font scale at `MAX_FONT_SIZE_MULTIPLIER` (ESLint enforces it); pass the same cap to any `TextInput`.
- Bulk key work across all locales can be delegated to the `translator` agent.
