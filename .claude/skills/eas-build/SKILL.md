---
name: eas-build
disable-model-invocation: true
description: Building, submitting and shipping OTA updates with EAS (eas build / submit / update, expo-updates channels, fingerprint runtimeVersion). Use when building the app, publishing an update, or changing native code / app.json native fields.
---

Run EAS CLI as `npx eas-cli@latest <command>`; substitute that for bare `eas` in docs examples.

## Placeholders

The project isn't linked to EAS until every `XXXX` in `app.json` is replaced: `updates.url` (`https://u.expo.dev/<projectId>`), `extra.eas.projectId` and `owner`. Never guess them: if they are still `XXXX`, stop and ask the user.

Secrets are never written to the repo:

- `ENGINE_PACKAGES_TOKEN` (`read:packages`): EAS environments `preview` and `production`, and a GitHub Actions secret. `scripts/setupEngineRegistry.js` reads it before `npm ci`.
- `EXPO_TOKEN`: GitHub Actions secret.

## Builds

- `npm run build:preview`: arm64 APK. `npm run build:production`: store build. Profiles and channels are in `eas.json`.
- `APP_VARIANT` (`preview` / `development`, set by the profile) changes the app name and package in `app.config.ts`, so the variants install side by side.
- Preview APK without EAS build credits: `.github/workflows/preview-android.yml`, started by hand from the Actions tab. It runs `eas build --local` and publishes a `preview-<run>` GitHub pre-release (the last 5 are kept).
- Internal testing release: `npm run release:internal` (`docs/server-build.md`).

## Updates

- `npm run update:preview` / `npm run update:production`. An update downloads on launch and applies on the next cold start.
- `runtimeVersion` uses the `fingerprint` policy: an update only reaches builds with the same native code, so a native change (native library, config plugin, `app.json` native field) needs a new build.

Docs: https://docs.expo.dev/eas/index.md
