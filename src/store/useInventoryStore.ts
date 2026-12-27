import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Boat } from '@/constants/boats';
import type { BoatModule } from '@/constants/boatUpgrades';
import type { ShopItem } from '@/constants/shopItems';
import type { Submarine } from '@/constants/submarines';
import type { UpgradeModule } from '@/constants/upgrades';
import { persistStorage } from './storage';

type InventoryState = {
  boats: Boat[];
  submarines: Submarine[];
  selectedBoat: Boat;
  selectedSubmarine: Submarine;
  /** Upgrade level of each module, 0 if absent. */
  upgrades: Partial<Record<Submarine, Partial<Record<UpgradeModule, number>>>>;
  /** Upgrade level of each boat module, 0 if absent. */
  boatUpgrades: Partial<Record<Boat, Partial<Record<BoatModule, number>>>>;
  /** Owned count of each shop item, 0 if absent. */
  items: Partial<Record<ShopItem, number>>;
  addItems: (item: ShopItem, count: number) => void;
  /** Items moved from `items` into each boat's trunk. */
  boatItems: Partial<Record<Boat, Partial<Record<ShopItem, number>>>>;
  loadItem: (boat: Boat, item: ShopItem) => void;
  unloadItem: (boat: Boat, item: ShopItem) => void;
  /** Removes one item from the boat's trunk for good. */
  consumeItem: (boat: Boat, item: ShopItem) => void;
  addBoat: (boat: Boat) => void;
  addSubmarine: (submarine: Submarine) => void;
  selectBoat: (boat: Boat) => void;
  selectSubmarine: (submarine: Submarine) => void;
  upgradeModule: (submarine: Submarine, module: UpgradeModule) => void;
  upgradeBoatModule: (boat: Boat, module: BoatModule) => void;
};

/** Moves one item into the boat's trunk, or out of it with `step` -1. */
function moveItem(
  { items, boatItems }: InventoryState,
  boat: Boat,
  item: ShopItem,
  step: 1 | -1,
): Partial<InventoryState> {
  const stored = (items[item] ?? 0) - step;
  const loaded = (boatItems[boat]?.[item] ?? 0) + step;

  if (stored < 0 || loaded < 0) return {};

  return {
    items: { ...items, [item]: stored },
    boatItems: { ...boatItems, [boat]: { ...boatItems[boat], [item]: loaded } },
  };
}

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set) => ({
      boats: ['minnow'],
      submarines: ['shrimp'],
      selectedBoat: 'minnow',
      selectedSubmarine: 'shrimp',
      upgrades: {},
      boatUpgrades: {},
      items: {},
      boatItems: {},
      loadItem: (boat, item) => set((state) => moveItem(state, boat, item, 1)),
      unloadItem: (boat, item) => set((state) => moveItem(state, boat, item, -1)),
      consumeItem: (boat, item) =>
        set((state) => {
          const loaded = state.boatItems[boat];
          const count = Math.max(0, (loaded?.[item] ?? 0) - 1);

          return { boatItems: { ...state.boatItems, [boat]: { ...loaded, [item]: count } } };
        }),
      addItems: (item, count) =>
        set((state) => ({ items: { ...state.items, [item]: (state.items[item] ?? 0) + count } })),
      addBoat: (boat) => set((state) => ({ boats: [...state.boats, boat] })),
      addSubmarine: (submarine) =>
        set((state) => ({ submarines: [...state.submarines, submarine] })),
      selectBoat: (selectedBoat) => set({ selectedBoat }),
      selectSubmarine: (selectedSubmarine) => set({ selectedSubmarine }),
      upgradeModule: (submarine, module) =>
        set((state) => {
          const levels = state.upgrades[submarine];
          const level = (levels?.[module] ?? 0) + 1;

          return {
            upgrades: { ...state.upgrades, [submarine]: { ...levels, [module]: level } },
          };
        }),
      upgradeBoatModule: (boat, module) =>
        set((state) => {
          const levels = state.boatUpgrades[boat];
          const level = (levels?.[module] ?? 0) + 1;

          return {
            boatUpgrades: { ...state.boatUpgrades, [boat]: { ...levels, [module]: level } },
          };
        }),
    }),
    {
      name: 'inventory',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({
        boats: state.boats,
        submarines: state.submarines,
        selectedBoat: state.selectedBoat,
        selectedSubmarine: state.selectedSubmarine,
        upgrades: state.upgrades,
        boatUpgrades: state.boatUpgrades,
        items: state.items,
        boatItems: state.boatItems,
      }),
    },
  ),
);
