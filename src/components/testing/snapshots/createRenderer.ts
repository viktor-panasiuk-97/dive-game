import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';

import { chromium, type Page } from 'playwright';

import type { Language } from '@/constants/languages';
import { buildPage } from './buildPage';
import { type CaseName, SNAPSHOT_CASES, type SnapshotCase } from './cases';

const START_TIME = new Date('2027-01-01T12:00:00Z');
const SETTLE_TIME = 5000; // ms of fake time, longer than every pop-in
const SCROLL_TO_END = 10_000; // px
const ACTION_TIMEOUT = 5000; // ms
const MAX_LAYOUT_ROUNDS = 80;
const STABLE_LAYOUT_ROUNDS = 5; // rounds in a row without a size change
const FRAME_CLIP = { x: 0, y: 0, width: 1, height: 1 };

export const SCREENS = {
  smallPhone: { width: 640, height: 360 },
  tablet: { width: 1280, height: 800 },
  portrait: { width: 390, height: 844 },
} as const;

export type Shot = { name: CaseName; screen: keyof typeof SCREENS; language: Language };

// Sizes are measured in layout callbacks, which need real frames: a screenshot forces one.
// Offset sizes ignore transforms, so running animations don't count as a layout change
async function settleLayout(page: Page) {
  let previous = '';
  let stableRounds = 0;

  for (let round = 0; round < MAX_LAYOUT_ROUNDS && stableRounds < STABLE_LAYOUT_ROUNDS; round++) {
    await page.screenshot({ clip: FRAME_CLIP });
    await page.evaluate(() => globalThis.waitForReact());
    await page.clock.runFor(0);
    const layout = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('div'), (element) =>
        [element.offsetWidth, element.offsetHeight].join('x'),
      ).join(),
    );
    stableRounds = layout === previous ? stableRounds + 1 : 0;
    previous = layout;
  }
}

async function settle(page: Page) {
  await page.evaluate(() => globalThis.waitForReact());
  await page.clock.runFor(SETTLE_TIME);
  await page.evaluate(() => globalThis.waitForImages());
  await page.evaluate(() => globalThis.fitScrollViews());
  await settleLayout(page);
  await page.evaluate(() => globalThis.waitForReact());
  await page.clock.runFor(100);
}

/** Opens headless Chromium with the bundled screens; time is faked, so animations always stop on the same frame. */
export async function createRenderer() {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ui-snapshots-'));
  const url = pathToFileURL(await buildPage(outDir)).href;
  // Unhinted text is drawn alike on different machines
  const browser = await chromium.launch({ args: ['--font-render-hinting=none'] });

  const render = async ({ name, screen, language }: Shot) => {
    const { press = [], scroll }: SnapshotCase = SNAPSHOT_CASES[name];
    const page = await browser.newPage({ viewport: SCREENS[screen], timezoneId: 'UTC' });
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.stack ?? error.message));
    const throwPageErrors = () => {
      if (errors.length > 0) throw new Error(`Page error: ${errors.join('\n')}`);
    };
    page.setDefaultTimeout(ACTION_TIMEOUT);

    try {
      // Paused before the page loads: a clock running meanwhile would shift the animations by a few ms
      await page.clock.install({ time: START_TIME });
      await page.clock.pauseAt(new Date(START_TIME.getTime() + 1000));
      await page.goto(url);
      throwPageErrors();
      await page.evaluate((shot) => globalThis.showCase(shot), { name, language });
      await settle(page);
      throwPageErrors();

      for (const key of press) {
        const label = await page.evaluate((value) => globalThis.getLabel(value), key);
        await page.getByText(label, { exact: true }).click();
        await settle(page);
      }

      if (scroll) {
        await page.mouse.move(SCREENS[screen].width / 2, SCREENS[screen].height / 2);
        await page.mouse.wheel(
          ...(scroll.map((direction) => direction * SCROLL_TO_END) as [number, number]),
        );
        await settle(page);
      }

      throwPageErrors();
      return await page.screenshot({ animations: 'disabled' });
    } finally {
      await page.close();
    }
  };

  const close = async () => {
    await browser.close();
    fs.rmSync(outDir, { recursive: true, force: true });
  };

  return { render, close };
}
