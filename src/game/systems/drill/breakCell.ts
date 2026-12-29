import { LEVELS } from '@/constants/levels';
import { type Resource, RESOURCES } from '@/constants/resources';
import { LEVEL_CHARS } from '@/game/chars';
import { CELL_SIZE, type GameEntities } from '@/game/entities';
import { mutateAddPickup } from '@/game/systems/addPickup';
import { mutateClearCell } from '@/game/systems/clearCell';
import { mutateLoadTrunk } from '@/game/systems/loadTrunk';
import { getCellChar } from '@/utils/getCellChar';
import { getChestCredits } from '@/utils/getChestCredits';
import { getDepthAt } from '@/utils/getDepth';
import { getMinedAmount } from '@/utils/getMinedAmount';
import { getResource } from '@/utils/getResource';
import { isSubmarineBlocked } from '@/utils/isSubmarineBlocked';

const TILE_WEAR = 1; // burr health points
const GASOLINE_CAN_AMOUNT = 80; // L

function mutateTakeResource(
  entities: GameEntities,
  resource: Resource,
  column: number,
  level: number,
) {
  entities.explosions.push({ column, level, kind: resource, elapsed: 0 });
  mutateLoadTrunk(
    entities,
    resource,
    getMinedAmount(RESOURCES[resource].regularNumberInTile, Math.random),
  );
}

function mutateTakeGasoline(entities: GameEntities) {
  entities.gasoline = Math.min(entities.modules.gasoline, entities.gasoline + GASOLINE_CAN_AMOUNT);
  entities.sounds.push('pickup');
}

function mutateOpenChest(entities: GameEntities, level: number) {
  const { chestCredits } = LEVELS[entities.levelId];
  const depth = getDepthAt(entities, level * CELL_SIZE);
  const credits = getChestCredits(chestCredits, depth, Math.random);

  entities.foundCredits += credits;
  entities.chestIncome += credits;
  mutateAddPickup(entities, 'credits', credits);
}

/** Moves the submarine to where the drill got, if it fits. */
function mutateAdvance({ map, submarine }: GameEntities) {
  const x = submarine.x + submarine.sink.x;
  const y = submarine.y + submarine.sink.y;

  if (isSubmarineBlocked(map, x, y, submarine.pitch)) return;

  submarine.x = x;
  submarine.y = y;
  submarine.sink.x = 0;
  submarine.sink.y = 0;
}

/** Turns the drilled cell into water, along with the plant on it, takes what was in it and moves the submarine on. */
export function mutateBreakCell(entities: GameEntities) {
  const { submarine } = entities;
  const { column, level, heading } = submarine.drillTarget!;
  const char = getCellChar(entities.map, column, level);
  const resource = getResource(char);

  entities.sounds.push('groundBreak');
  entities.burrHealth = Math.max(0, entities.burrHealth - TILE_WEAR);

  if (resource) mutateTakeResource(entities, resource, column, level);
  if (char === LEVEL_CHARS.gasoline) mutateTakeGasoline(entities);
  if (char === LEVEL_CHARS.shownChest) mutateOpenChest(entities, level);

  mutateClearCell(entities, column, level);
  submarine.drillTarget = null;
  submarine.chainHeading = heading;
  mutateAdvance(entities);
}
