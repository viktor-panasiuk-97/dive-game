This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Project overview

**SubDrill: Deep Sea Miner** (`SubDrill` in the app) — Android game on the game engine: the player dives in a submarine, drills for resources, unloads them at a boat, and buys boats, submarines, upgrades and items.

## Stack

- Entry `index.ts` imports `./src/sentry`, `./src/i18n` and `./src/sounds` before `expo-router/entry`.
- Crash reporting: Sentry (org `selfemployed-92`, project `deep-dive`), set up in `src/sentry.ts`, reports only on the `preview` and `production` channels. DSN in `EXPO_PUBLIC_SENTRY_DSN` (`.env.local`, EAS env); source maps need the `SENTRY_AUTH_TOKEN` EAS secret.
- Engine: private npm package `@viktor-panasiuk-97/react-game-engine` (GitHub Packages), own repo `viktor-panasiuk-97/react-game-engine`, cloned next to this one (`D:/react-game-engine`). Import by file through the `@engine/` alias (`paths` in `tsconfig.json`): `@engine/loop/frame`; only config files (`tsconfig.json`, `jest.config.js`) use the package name. Installing needs a `read:packages` token in `~/.npmrc`.
- Engine guide: `node_modules/@viktor-panasiuk-97/react-game-engine/ENGINE.md`. Read it before using or changing the engine; every export has a JSDoc.
- Never edit the engine in `node_modules`: change it in its repo, release a version, then update it here.
- The engine holds only code reusable by any game unchanged. Game concepts, design values, stores and i18n live here and reach it through props, parameters or callbacks.
- i18n: `i18next` + `react-i18next`, locales `src/i18n/locales` (en, uk), device language.
- Tests: Jest (`jest-expo`), guide in `docs/testing.md`; UI screenshots: `npm run test:snapshots`.

## Conventions

- Component folder: `Name/Name.tsx` + `index.ts` barrel, re-exported from `src/components/index.ts`.
- `src/utils/`: pure functions only, each with a short JSDoc. Store / native / audio access → hook in `src/hooks/`.
- `src/services/`: adapters over one platform API.
- Names say what they do; short names only when the folder gives context.
- Named exports everywhere except route files (default). Non-route code stays outside `src/app/`.
- `StyleSheet.create` at the bottom; module constants `UPPER_SNAKE_CASE`; units as trailing comment.
- UI text via `useTranslation()` with keys in every locale, or delegate to the `translator` agent.

## Expo

Expo changes every SDK: never trust memory for Expo / EAS / RN APIs. Delegate lookups to the `expo-docs` agent.

## Commands

npm (`package-lock.json`).

```bash
npx expo install <package>  # ALWAYS instead of npm add
npm run check               # lint + typecheck + sprites check + tests
```

Run `npm run check` before declaring any task done (or the `check-runner` agent).

Preview APK without EAS cloud builds: on the server PC over SSH, see `docs/server-build.md`.

`npm run release:internal`: production build of committed `main` on the server PC, then upload to Play internal testing (`docs/server-build.md`).

## Privacy policy

- Published at https://viktor-panasiuk-97.github.io/deep-dive/privacy-policy.html; source `deep-dive/privacy-policy.md` + `.html` in the `viktor-panasiuk-97.github.io` repo. Linked from the About screen (`src/constants/links.ts`).
- Keep it up to date: a change to what data the app stores or sends, its permissions, third-party SDKs (crash reporting, ads, analytics, purchases) or the support email needs the policy updated in both files, with a new "Last updated" date. Tell the user; the Play Data safety form may need the same change.

## Rules

- Write new tests only when asked directly (`unit-tests` agent, `docs/testing.md`).
- If a change touches code already covered by tests, update those tests before committing.
- Before each commit run tests related to modified files: `npm run test:changed`.
- `ios/` / `android/` are generated (CNG): never edit; configure via `app.json` and config plugins.
- A library with native code needs a development build (`npx expo run:android`).
- Prefer Expo modules over third-party libraries.
