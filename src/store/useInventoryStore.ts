import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Boat } from '@/constants/boats';
import type { BoatModule } from '@/constants/boatUpgrades';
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
  addBoat: (boat: Boat) => void;
  addSubmarine: (submarine: Submarine) => void;
  selectBoat: (boat: Boat) => void;
  selectSubmarine: (submarine: Submarine) => void;
  upgradeModule: (submarine: Submarine, module: UpgradeModule) => void;
  upgradeBoatModule: (boat: Boat, module: BoatModule) => void;
};

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set) => ({
      boats: ['minnow'],
      submarines: ['shrimp'],
      selectedBoat: 'minnow',
      selectedSubmarine: 'shrimp',
      upgrades: {},
      boatUpgrades: {},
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
      }),
    },
  ),
);
