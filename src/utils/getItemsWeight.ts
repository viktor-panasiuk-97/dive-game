import { SHOP_ITEMS, SHOP_ITEM_IDS, type ShopItem } from '@/constants/shopItems';

/** Kg of all the shop items counted. */
export function getItemsWeight(items: Partial<Record<ShopItem, number>> = {}) {
  return SHOP_ITEM_IDS.reduce(
    (total, item) => total + (items[item] ?? 0) * SHOP_ITEMS[item].weight,
    0,
  );
}
