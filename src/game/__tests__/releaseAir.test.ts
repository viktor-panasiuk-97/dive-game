import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, createGameEntities, type GameEntities } from '@/game/entities';
import { mutateReleaseAir } from '@/game/releaseAir';
import { AirBlowHandler } from '@/game/systems/handlers/airBlow';
import { SubmarineHandler } from '@/game/systems/handlers/submarine';
import { canReleaseAir } from '@/utils/canReleaseAir';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';
import { isSunk } from '@/utils/isSunk';

const FRAME = 16; // ms

const water = LEVEL_CHARS.water.repeat(10);
const ground = LEVEL_CHARS.ground.repeat(10);
const map = [...Array<string>(9).fill(water), ground];

/** A submarine without gasoline in open water, well below the surface. */
function createStranded() {
  const entities = createGameEntities({
    levelId: 'level_1',
    map: [...map],
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: {},
  });

  entities.surfaceRow = 0;
  entities.gasoline = 0;
  entities.submarine.x = 4 * CELL_SIZE;
  entities.submarine.y = 4 * CELL_SIZE;

  return entities;
}

const putOnBottom = (entities: GameEntities) => {
  // The level submarine's solid part ends above its frame's bottom.
  while (!isSunk({ ...entities, air: 0, airBlowTime: 0 })) entities.submarine.y -= 1;
};

function run(entities: GameEntities, duration: number) {
  const args = { time: { delta: FRAME } } as Parameters<typeof AirBlowHandler>[1];

  for (let time = 0; time < duration; time += FRAME) {
    AirBlowHandler(entities, args);
    SubmarineHandler(entities, args);
  }
}

describe('releasing air', () => {
  it('empties the tank and pushes longer the more air there was', () => {
    const full = createStranded();
    const half = createStranded();
    half.air = full.air / 2;

    mutateReleaseAir(full);
    mutateReleaseAir(half);

    expect(full.air).toBe(0);
    expect(full.submarine.velocity.y).toBeGreaterThan(0);
    expect(full.airBlowTime).toBe(half.airBlowTime * 2);
  });

  it('does nothing with gasoline left or without air', () => {
    const fuelled = createStranded();
    fuelled.gasoline = 1;
    const airless = createStranded();
    airless.air = 0;

    for (const entities of [fuelled, airless]) {
      expect(canReleaseAir(entities)).toBe(false);
      mutateReleaseAir(entities);
      expect(entities.airBlowTime).toBe(0);
    }
  });

  it('lifts the submarine, which sinks again once the push is over', () => {
    const entities = createStranded();
    entities.air = 10;
    const start = entities.submarine.y;

    mutateReleaseAir(entities);
    run(entities, 200);

    expect(entities.submarine.y).toBeGreaterThan(start);

    run(entities, 2000);
    const later = entities.submarine.y;
    run(entities, 200);

    expect(entities.submarine.y).toBeLessThan(later);
  });

  it('lets the pad steer aside while rising', () => {
    const entities = createStranded();
    const { x, y } = entities.submarine;
    entities.direction = { x: 1, y: 0 };

    mutateReleaseAir(entities);
    run(entities, 200);

    expect(entities.submarine.x).toBeGreaterThan(x);
    expect(entities.submarine.y).toBeGreaterThan(y);
  });

  it('ignores the pad without a push', () => {
    const entities = createStranded();
    const { x } = entities.submarine;
    entities.direction = { x: 1, y: 0 };

    run(entities, 200);

    expect(entities.submarine.x).toBe(x);
  });
});

describe('stranded on the bottom', () => {
  it('gives a few seconds to release the air', () => {
    const entities = createStranded();
    putOnBottom(entities);

    run(entities, 4000);
    expect(isSunk(entities)).toBe(false);

    run(entities, 2000);
    expect(isSunk(entities)).toBe(true);
  });

  it('is over at once without air', () => {
    const entities = createStranded();
    putOnBottom(entities);
    entities.air = 0;

    expect(isSunk(entities)).toBe(true);
  });

  it('starts counting anew after a refill', () => {
    const entities = createStranded();
    entities.strandedTime = 4000;
    entities.gasoline = 1;

    run(entities, FRAME);

    expect(entities.strandedTime).toBe(0);
  });
});
