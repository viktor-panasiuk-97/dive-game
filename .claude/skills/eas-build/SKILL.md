---
name: eas-build
disable-model-invocation: true
description: Building, submitting and shipping OTA updates with EAS (eas build / submit / update, expo-updates channels, fingerprint runtimeVersion). Use when building the app, publishing an update, or changing native code / app.json native fields.
---

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `npx eas-cli@latest <command>`; substitute that for bare `eas` in docs examples.

Over-the-air updates use `expo-updates` (`updates.url` in `app.json`, one `channel` per build profile in `eas.json`): `npm run update:preview` / `npm run update:production` (the latter also uploads source maps to Sentry, needs `SENTRY_AUTH_TOKEN`). Updates download on launch (and at most hourly from the main menu) and apply on the next cold start, or when the player accepts the main menu restart prompt (`src/hooks/useOtaUpdate.ts`), so a level is never reloaded mid-game. `runtimeVersion` uses the `fingerprint` policy: an update only reaches builds with the same native code, so any native change (new native library, config plugin, `app.json` native field) needs a new build.

Free preview APKs are built on GitHub Actions (`.github/workflows/preview-android.yml`, started by hand from the Actions tab): `eas build --local` with the `preview` profile, so the APK matches a cloud preview build (same channel, fingerprint and remote signing credentials) without using EAS build credits. The APK is published as a `preview-<run>` GitHub pre-release (only the last 5 are kept) and the direct download link is shown in the run summary; GitHub's own Actions notification email links to the run. Repo secrets: `EXPO_TOKEN`, `ENGINE_PACKAGES_TOKEN` (engine package, `docs/engine-package.md`); optional `EXPO_PUBLIC_SENTRY_DSN` and `SENTRY_AUTH_TOKEN` (source map upload is skipped without it).

Quick arm64 preview APK (for real phones, no EAS credits) is built on the server PC (`SERVER_PC.md`): bundle `main`, `scp` it to `E:/prehistory-man.bundle`, `git fetch` + `git checkout -f -B main FETCH_HEAD` in `E:\prehistory-man`, delete the old `app-release.apk`, then run `E:\Android\fresh-arm64.bat` (removes `android\`, `npm ci`, prebuild, arm64-only release build with `APP_VARIANT=preview`). `scp` `E:\prehistory-man\android\app\build\outputs\apk\release\app-release.apk` to `E:\Claude\builds\prehistory-man-preview-<short sha>.apk`. `build-multi.bat` / `fresh-build.bat` add armeabi-v7a and x86_64 (emulator) and are much slower: use them only when asked.

Uncommitted changes for a server build: bundle `main` as above, then `tar` the changed and untracked files (`git diff --name-only HEAD` + `git ls-files --others --exclude-standard`), `scp` the tar and extract it in `E:\prehistory-man` after the checkout. Never commit just to build.

High-quality assets: the high-quality Skia sprites aren't in the bundle; the app downloads them from the Cloudflare R2 CDN (bucket `expo-assets-cdn`) under `<app.json version>/<path>` (`src/hooks/highQualityAssets.ts`). Every build needs `EXPO_PUBLIC_ASSETS_CDN_URL` (set in the EAS preview / production environments; for a server build `scp` a `.env` holding only that line into `E:\prehistory-man`, never the Sentry token). New version: `npm run bump-version -- [patch|minor|major]` bumps `app.json` + `package.json` and uploads the assets for it (`npx wrangler login` first); after changing a sprite without a bump, rerun `npm run upload:high-assets`. Upload before releasing, or the build's download fails.

Before a production (store) build, go through `docs/release-checklist.md`.

Docs: https://docs.expo.dev/eas/index.md
