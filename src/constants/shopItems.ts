import shopItems from '@assets/shopItems.json';

export type ShopItem = keyof typeof shopItems;

export type ShopItemConfig = {
  price: number; // credits
  weight: number; // kg
};

/** Typed view of `assets/shopItems.json`, the only list of shop items. */
export const SHOP_ITEMS: Record<ShopItem, ShopItemConfig> = shopItems;

export const SHOP_ITEM_IDS = Object.keys(shopItems) as ShopItem[];
