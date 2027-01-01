import shopItems from '@assets/shopItems.json';

export type ShopItem = keyof typeof shopItems;

/** Items that repair a module at the station. */
export type RepairItem = Exclude<ShopItem, 'dynamite'>;

export type ShopItemConfig = {
  price: number; // credits
  weight: number; // kg
};

/** Typed view of `assets/shopItems.json`, the only list of shop items. */
export const SHOP_ITEMS: Record<ShopItem, ShopItemConfig> = shopItems;

export const ITEM_SPRITES = {
  radarRepairBox: 'itemsRadarRepairBox',
  burrRepairBox: 'itemsBurrRepairBox',
  dynamite: 'itemsDynamite',
} as const satisfies Record<ShopItem, string>;

export const SHOP_ITEM_IDS = Object.keys(shopItems) as ShopItem[];

export const REPAIR_ITEM_IDS = SHOP_ITEM_IDS.filter(
  (item): item is RepairItem => item !== 'dynamite',
);
