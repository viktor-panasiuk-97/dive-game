import { REPAIR_ITEM_IDS, SHOP_ITEM_IDS } from '@/constants/shopItems';

describe('shop items', () => {
  it('sells dynamite, which repairs nothing', () => {
    expect(SHOP_ITEM_IDS).toContain('dynamite');
    expect(REPAIR_ITEM_IDS).toEqual(SHOP_ITEM_IDS.filter((item) => item !== 'dynamite'));
  });
});
