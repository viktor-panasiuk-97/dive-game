# Testing

Jest with the `jest-expo` preset (`jest.config.js`), `npm test`.

- Tests are `__tests__/<name>.test.ts` next to the source folder.
- Import with `@/` and `@engine/` aliases.
- Test behavior and edge cases, not implementation details.

## UI snapshots

Screenshots of the menu screens and pop-ups. Slow, so they run only on request, never in `npm test` or `npm run check`.

`src/components/testing/snapshots/` bundles the real screens with esbuild for `react-native-web` (native packages stubbed), opens them in headless Chromium (Playwright, fake clock) and compares them with the baselines in `__tests__/__image_snapshots__/`. Every case is shot in Ukrainian on a small phone and in English on a tablet, in the Roboto font.

```bash
npx playwright install chromium-headless-shell  # once per machine, and after a Playwright update
npm run test:snapshots                          # check
npm run test:snapshots -- -u                    # update, then review the images
```

A new case is a name in `cases.ts` and its element and store state in `elements.tsx`; test files are named `*Snapshots.test.ts`.

The browser isn't the device: the shots catch layout and text changes, not Android rendering differences. The dive itself (world and HUD) isn't covered.
