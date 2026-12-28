import { SHOP_ITEMS, SHOP_ITEM_IDS, type ShopItem } from '@/constants/shopItems';

/** Kg of all the shop items counted. */
export function getItemsWeight(items: Partial<Record<ShopItem, number>> = {}) {
  let total = 0;

  for (let index = 0; index < SHOP_ITEM_IDS.length; index++) {
    const item = SHOP_ITEM_IDS[index];

    total += (items[item] ?? 0) * SHOP_ITEMS[item].weight;
  }

  return total;
}
