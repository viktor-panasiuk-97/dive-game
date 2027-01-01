import { FREE_CONDITION } from '@/constants/repair';
import { SUBMARINES } from '@/constants/submarines';
import { UPGRADES } from '@/constants/upgrades';
import { getRepairPrice } from '@/utils/getRepairPrice';

const { price } = SUBMARINES.shrimp;

describe('getRepairPrice', () => {
  it('is 1% of the submarine price from the free condition to full', () => {
    expect(getRepairPrice('shrimp', {}, FREE_CONDITION)).toBe(Math.ceil(price * 0.01));
  });

  it('is nothing for a full hull', () => {
    expect(getRepairPrice('shrimp', {}, 1)).toBe(0);
  });

  it('is cheaper for less damage, rounded up', () => {
    const half = (1 + FREE_CONDITION) / 2;

    expect(getRepairPrice('shrimp', {}, half)).toBe(Math.ceil(price * 0.005));
    expect(getRepairPrice('shrimp', {}, 0.999)).toBe(1);
  });

  it('counts the credits spent on the bought upgrade levels', () => {
    const [first, second] = UPGRADES.shrimp.body;
    const [engine] = UPGRADES.shrimp.engine;
    const worth = price + first.price + second.price + engine.price;

    expect(getRepairPrice('shrimp', { body: 2, engine: 1 }, FREE_CONDITION)).toBe(
      Math.ceil(worth * 0.01),
    );
  });
});
