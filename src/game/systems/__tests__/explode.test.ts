import { RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import {
  CELL_SIZE,
  createGameEntities,
  DYNAMITE_FUSE_DURATION,
  type GameEntities,
} from '@/game/entities';
import { mutateExplode } from '@/game/systems/explode';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getCellChar } from '@/utils/getCellChar';
import { getGroundRows } from '@/utils/getGroundRows';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

const SIZE = 10;
const { water, ground, rock, shownRock, mine, groundMine } = LEVEL_CHARS;

/** Water with the chars put in their cells, and the submarine far from the cell at 4, 4. */
function createEntities(cells: [column: number, level: number, char: string][] = []) {
  const map = Array<string>(SIZE).fill(water.repeat(SIZE));

  for (const [column, level, char] of cells) {
    const row = SIZE - 1 - level;
    map[row] = map[row].slice(0, column) + char + map[row].slice(column + 1);
  }

  const entities = createGameEntities({
    levelId: 'level_1',
    map,
    ground: getGroundRows(map),
    boatConfig: getBoatConfig('minnow'),
    submarine: 'shrimp',
    modules: getSubmarineModules('shrimp'),
    items: {},
  });

  entities.submarine.x = 8 * CELL_SIZE;
  entities.submarine.y = 8 * CELL_SIZE;

  return entities;
}

const charAt = ({ map }: GameEntities, column: number, level: number) =>
  getCellChar(map, column, level);

describe('explosion', () => {
  it('plays its effect and sound', () => {
    const entities = createEntities();

    mutateExplode(entities, 4, 4);

    expect(entities.explosions).toEqual([{ column: 4, level: 4, kind: 'mine', elapsed: 0 }]);
    expect(entities.sounds).toEqual(['mineExplosion']);
  });

  it('clears the ground in the 3x3 cells around it only', () => {
    const cells: [number, number, string][] = [];

    for (let level = 2; level <= 6; level++) {
      for (let column = 2; column <= 6; column++) cells.push([column, level, ground]);
    }

    const entities = createEntities(cells);

    mutateExplode(entities, 4, 4);

    for (const [column, level] of cells) {
      const isInBlast = Math.abs(column - 4) <= 1 && Math.abs(level - 4) <= 1;

      expect(charAt(entities, column, level)).toBe(isInBlast ? water : ground);
    }
  });

  it('leaves the rocks', () => {
    const entities = createEntities([
      [3, 4, rock],
      [5, 4, shownRock],
    ]);

    mutateExplode(entities, 4, 4);

    expect(charAt(entities, 3, 4)).toBe(rock);
    expect(charAt(entities, 5, 4)).toBe(shownRock);
  });

  it('turns a resource into a heap', () => {
    const [resource] = Object.keys(RESOURCES) as (keyof typeof RESOURCES)[];
    const { char, regularNumberInTile } = RESOURCES[resource];
    const entities = createEntities([[5, 5, char]]);

    mutateExplode(entities, 4, 4);

    expect(charAt(entities, 5, 5)).toBe(water);
    expect(entities.heaps).toEqual([expect.objectContaining({ column: 5, row: 5, resource })]);
    expect(entities.heaps[0].amount).toBeGreaterThanOrEqual(regularNumberInTile[0]);
    expect(entities.heaps[0].amount).toBeLessThanOrEqual(regularNumberInTile[1]);
  });

  it('stops at the edge of the map', () => {
    const entities = createEntities([[1, 1, ground]]);

    mutateExplode(entities, 0, 0);

    expect(charAt(entities, 1, 1)).toBe(water);
    expect(entities.map).toHaveLength(SIZE);
    expect(entities.map.every((row) => row.length === SIZE)).toBe(true);
  });

  it('sets off the mines around it, one after another', () => {
    const entities = createEntities([
      [5, 4, mine],
      [6, 4, groundMine],
    ]);
    entities.armedMines.push({ column: 5, level: 4, elapsed: 0 });

    mutateExplode(entities, 4, 4);

    expect(entities.explosions.filter(({ kind }) => kind === 'mine')).toHaveLength(3);
    expect(charAt(entities, 5, 4)).toBe(water);
    expect(charAt(entities, 6, 4)).toBe(water);
    expect(entities.armedMines).toEqual([]);
  });

  it('damages the submarine in range', () => {
    const entities = createEntities();
    entities.submarine.x = 5 * CELL_SIZE;
    entities.submarine.y = 5 * CELL_SIZE;
    entities.shield = 0;
    const { health } = entities;

    mutateExplode(entities, 4, 4);

    expect(entities.health).toBe(health - 33);
  });

  it('spares the submarine out of range', () => {
    const entities = createEntities();
    entities.submarine.x = 6 * CELL_SIZE;
    entities.submarine.y = 4 * CELL_SIZE;
    const { health } = entities;

    mutateExplode(entities, 4, 4);

    expect(entities.health).toBe(health);
  });

  it('burns out the fuses of the dynamite in the 3x3 cells around it only', () => {
    const entities = createEntities();
    entities.dynamites.push(
      { column: 3, level: 3, elapsed: 0 },
      { column: 5, level: 5, elapsed: 100 },
      { column: 6, level: 4, elapsed: 0 },
      { column: 4, level: 2, elapsed: 0 },
    );

    mutateExplode(entities, 4, 4);

    expect(entities.dynamites.map(({ elapsed }) => elapsed)).toEqual([
      DYNAMITE_FUSE_DURATION,
      DYNAMITE_FUSE_DURATION,
      0,
      0,
    ]);
  });
});
