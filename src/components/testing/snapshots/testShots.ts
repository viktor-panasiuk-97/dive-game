import { toMatchImageSnapshot } from 'jest-image-snapshot';

import { type CaseName, SNAPSHOT_CASES } from './cases';
import { createRenderer, type Shot } from './createRenderer';

const MAX_DIFFERENT_PIXELS = 50; // edges of rotated images aren't drawn the same every time

/** The longest words on the least space, and the most space. */
export function getShots(names: readonly CaseName[]): Shot[] {
  return names.flatMap((name): Shot[] => {
    const portrait = 'portrait' in SNAPSHOT_CASES[name];

    return [
      { name, screen: portrait ? 'portrait' : 'smallPhone', language: 'uk' },
      { name, screen: portrait ? 'portrait' : 'tablet', language: 'en' },
    ];
  });
}

/** Renders every shot and compares it with its baseline. */
export function testShots(shots: Shot[]) {
  let renderer: Awaited<ReturnType<typeof createRenderer>>;

  expect.extend({ toMatchImageSnapshot });

  beforeAll(async () => {
    renderer = await createRenderer();
  }, 60_000);

  afterAll(() => renderer?.close());

  it.each(shots)(
    '$name on $screen in $language',
    async (shot) => {
      expect(await renderer.render(shot)).toMatchImageSnapshot({
        runInProcess: true,
        failureThreshold: MAX_DIFFERENT_PIXELS,
        customDiffConfig: { threshold: 0.01 },
        customSnapshotIdentifier: `${shot.name}-${shot.screen}-${shot.language}`,
      });
    },
    30_000,
  );
}
