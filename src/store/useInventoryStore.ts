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
  /** Hull share left of each submarine, full if absent. */
  conditions: Partial<Record<Submarine, number>>;
  setCondition: (submarine: Submarine, condition: number) => void;
  /** Owned count of each shop item, 0 if absent. */
  items: Partial<Record<ShopItem, number>>;
  addItems: (item: ShopItem, count: number) => void;
  /** Items moved from `items` into each boat's trunk. */
  boatItems: Partial<Record<Boat, Partial<Record<ShopItem, number>>>>;
  loadItem: (boat: Boat, item: ShopItem, count?: number) => void;
  unloadItem: (boat: Boat, item: ShopItem, count?: number) => void;
  /** Replaces the boat's trunk with what is left in it after a dive. */
  setBoatItems: (boat: Boat, items: Partial<Record<ShopItem, number>>) => void;
  addBoat: (boat: Boat) => void;
  addSubmarine: (submarine: Submarine) => void;
  selectBoat: (boat: Boat) => void;
  selectSubmarine: (submarine: Submarine) => void;
  upgradeModule: (submarine: Submarine, module: UpgradeModule) => void;
  upgradeBoatModule: (boat: Boat, module: BoatModule) => void;
};

/** Moves `step` items into the boat's trunk, or out of it when negative. */
function moveItem(
  { items, boatItems }: InventoryState,
  boat: Boat,
  item: ShopItem,
  step: number,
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
      conditions: {},
      items: {},
      boatItems: {},
      setCondition: (submarine, condition) =>
        set((state) => ({ conditions: { ...state.conditions, [submarine]: condition } })),
      loadItem: (boat, item, count = 1) => set((state) => moveItem(state, boat, item, count)),
      unloadItem: (boat, item, count = 1) => set((state) => moveItem(state, boat, item, -count)),
      setBoatItems: (boat, items) =>
        set((state) => ({ boatItems: { ...state.boatItems, [boat]: items } })),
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
        conditions: state.conditions,
        items: state.items,
        boatItems: state.boatItems,
      }),
    },
  ),
);
