import { DIVE_STEPS, type DiveStepStart } from '@/constants/diveSteps';
import { BOATS } from '@/constants/boats';
import { mapResources } from '@/constants/resources';
import { CELL_SIZE, type GameEntities, MODULE_HEALTH_CAPACITY } from '@/game/entities';

const START: DiveStepStart = { x: 1000, y: 1000, radar: null };

const createRadar = () => ({ x: 0, y: 0, radius: 0, range: 1, marks: [], blinkTime: 0 });

const createEntities = () =>
  ({
    submarine: { x: START.x, y: START.y },
    trunk: mapResources(() => 0),
    boat: { config: BOATS.minnow, trunk: mapResources(() => 0) },
    station: false,
    radar: null,
    radarHealth: MODULE_HEALTH_CAPACITY,
  }) as unknown as GameEntities;

const getStep = (id: (typeof DIVE_STEPS)[number]['id']) => {
  const step = DIVE_STEPS.find((item) => item.id === id)!;

  if (!('isDone' in step)) throw new Error(`${id} is not a task`);

  return step;
};

const isDone = (id: (typeof DIVE_STEPS)[number]['id'], entities: GameEntities, start = START) =>
  getStep(id).isDone(entities, start);

describe('DIVE_STEPS', () => {
  it('ends with a task that only leaving the dive finishes', () => {
    const last = DIVE_STEPS[DIVE_STEPS.length - 1];

    expect(last.id).toBe('leave');
    expect(isDone('leave', createEntities())).toBe(false);
  });

  it('finishes the move after a cell in any direction', () => {
    const entities = createEntities();
    entities.submarine.y -= CELL_SIZE - 1;
    expect(isDone('move', entities)).toBe(false);

    entities.submarine.y -= 1;
    expect(isDone('move', entities)).toBe(true);
  });

  it('counts the coal both in the submarine and in the boat', () => {
    const entities = createEntities();
    entities.trunk.coal = 60;
    expect(isDone('drill', entities)).toBe(false);

    entities.boat.trunk.coal = 40;
    expect(isDone('drill', entities)).toBe(true);
  });

  describe('radar', () => {
    it('ignores a ping made before the step', () => {
      const entities = createEntities();
      entities.radar = createRadar();

      expect(isDone('radar', entities, { ...START, radar: entities.radar })).toBe(false);
    });

    it('finishes with a new ping', () => {
      const entities = createEntities();
      const start = { ...START, radar: createRadar() };
      entities.radar = createRadar();

      expect(isDone('radar', entities, start)).toBe(true);
    });

    it('repairs a worn out radar', () => {
      const entities = createEntities();
      entities.radarHealth = 0;
      const step = DIVE_STEPS.find((item) => item.id === 'radar')!;

      if ('mutatePrepare' in step) step.mutatePrepare(entities);

      expect(entities.radarHealth).toBe(MODULE_HEALTH_CAPACITY);
    });
  });

  describe('unload', () => {
    it('waits until the trunk is empty at the station', () => {
      const entities = createEntities();
      entities.trunk.coal = 20;
      entities.boat.trunk.coal = 80;
      entities.station = true;
      expect(isDone('unload', entities)).toBe(false);

      entities.trunk.coal = 0;
      expect(isDone('unload', entities)).toBe(true);

      entities.station = false;
      expect(isDone('unload', entities)).toBe(false);
    });

    it('finishes when the full boat cannot take the rest', () => {
      const entities = createEntities();
      entities.station = true;
      entities.trunk.coal = 100;
      entities.boat.trunk.coal = BOATS.minnow.trunkCapacity;

      expect(isDone('unload', entities)).toBe(true);
    });

    it('needs something in the boat', () => {
      const entities = createEntities();
      entities.station = true;

      expect(isDone('unload', entities)).toBe(false);
    });
  });
});
