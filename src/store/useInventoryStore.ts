import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Boat } from '@/constants/boats';
import type { Submarine } from '@/constants/submarines';
import { persistStorage } from './storage';

type InventoryState = {
  boats: Boat[];
  submarines: Submarine[];
  addBoat: (boat: Boat) => void;
  addSubmarine: (submarine: Submarine) => void;
};

export const useInventoryStore = create<InventoryState>()(
  persist(
    (set) => ({
      boats: ['minnow'],
      submarines: ['shrimp'],
      addBoat: (boat) => set((state) => ({ boats: [...state.boats, boat] })),
      addSubmarine: (submarine) =>
        set((state) => ({ submarines: [...state.submarines, submarine] })),
    }),
    {
      name: 'inventory',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({ boats: state.boats, submarines: state.submarines }),
    },
  ),
);
