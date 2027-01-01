import { SHOP_ITEMS, SHOP_ITEM_IDS, type ShopItem } from '@/constants/shopItems';
import { useInventoryStore } from '@/store';
import { getBoatConfig } from '@/utils/getBoatConfig';
import { getItemsWeight } from '@/utils/getItemsWeight';

/** Items in the inventory and in the selected boat's trunk, and moving them between the two. */
export function useTrunkLoader() {
  const boat = useInventoryStore((state) => state.selectedBoat);
  const boatUpgrades = useInventoryStore((state) => state.boatUpgrades[boat]);
  const items = useInventoryStore((state) => state.items);
  const loaded = useInventoryStore((state) => state.boatItems[boat]);
  const loadItem = useInventoryStore((state) => state.loadItem);
  const unloadItem = useInventoryStore((state) => state.unloadItem);
  const capacity = getBoatConfig(boat, boatUpgrades).trunkCapacity;
  const load = getItemsWeight(loaded);

  return {
    load,
    capacity,
    stored: SHOP_ITEM_IDS.filter((item) => items[item]).map((item) => ({
      item,
      count: items[item] ?? 0,
      fits: load + SHOP_ITEMS[item].weight <= capacity,
    })),
    loaded: SHOP_ITEM_IDS.filter((item) => loaded?.[item]).map((item) => ({
      item,
      count: loaded?.[item] ?? 0,
    })),
    loadItem: (item: ShopItem) => loadItem(boat, item),
    unloadItem: (item: ShopItem) => unloadItem(boat, item),
    /** How many of the items can go to the other side. */
    movableCount: (item: ShopItem, from: 'inventory' | 'trunk') => {
      if (from === 'trunk') return loaded?.[item] ?? 0;

      const fitting = Math.floor((capacity - load) / SHOP_ITEMS[item].weight);

      return Math.max(0, Math.min(items[item] ?? 0, fitting));
    },
    moveItems: (item: ShopItem, from: 'inventory' | 'trunk', count: number) =>
      (from === 'inventory' ? loadItem : unloadItem)(boat, item, count),
  };
}
