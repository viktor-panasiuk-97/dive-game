import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, createGameEntities, type GameEntities } from '@/game/entities';
import { WreckHandler } from '@/game/systems/handlers/wreck';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineBox } from '@/utils/getSubmarineBox';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const water = LEVEL_CHARS.water.repeat(10);
const ground = LEVEL_CHARS.ground.repeat(10);
const map = [...Array<string>(9).fill(water), ground];

/** A submarine resting on the level bottom without gasoline and air. */
function createSunk() {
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
  entities.air = 0;
  entities.submarine.x = 4 * CELL_SIZE;
  // The solid part's bottom on the ground row's top.
  entities.submarine.y = CELL_SIZE - getSubmarineBox(0).y;

  return entities;
}

const wreck = (entities: GameEntities) =>
  WreckHandler(entities, {} as Parameters<typeof WreckHandler>[1]);

describe('wreck', () => {
  it('blows up the sunk submarine at the center of its solid part', () => {
    const entities = createSunk();
    const { x, y } = entities.submarine;
    const box = getSubmarineBox(0);

    wreck(entities);

    expect(entities.wrecked).toBe(true);
    expect(entities.sounds).toEqual(['mineExplosion']);
    expect(entities.explosions).toEqual([
      {
        column: (x + box.x + box.width / 2) / CELL_SIZE - 0.5,
        level: (y + box.y + box.height / 2) / CELL_SIZE - 0.5,
        kind: 'mine',
        elapsed: 0,
      },
    ]);
  });

  it('blows up only once', () => {
    const entities = createSunk();

    wreck(entities);
    entities.explosions.length = 0;
    wreck(entities);

    expect(entities.explosions).toHaveLength(0);
    expect(entities.sounds).toHaveLength(1);
  });

  it('waits while the air can still be released', () => {
    const entities = createSunk();
    entities.air = 10;

    wreck(entities);

    expect(entities.wrecked).toBe(false);
    expect(entities.explosions).toHaveLength(0);
  });

  it('leaves a submarine that still sinks or has gasoline', () => {
    const sinking = createSunk();
    sinking.submarine.y = 4 * CELL_SIZE;
    const fuelled = createSunk();
    fuelled.gasoline = 1;

    for (const entities of [sinking, fuelled]) {
      wreck(entities);

      expect(entities.wrecked).toBe(false);
      expect(entities.explosions).toHaveLength(0);
    }
  });
});
