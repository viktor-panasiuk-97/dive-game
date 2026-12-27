import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { GameMode } from '@/constants/gameModes';
import type { GameSnapshot } from '@/game/snapshot';
import { persistStorage } from './storage';

type SaveState = {
  /** The unfinished dive of each mode. */
  snapshots: Partial<Record<GameMode, GameSnapshot>>;
  setSnapshot: (mode: GameMode, snapshot: GameSnapshot) => void;
  clearSnapshot: (mode: GameMode) => void;
};

export const useSaveStore = create<SaveState>()(
  persist(
    (set) => ({
      snapshots: {},
      setSnapshot: (mode, snapshot) =>
        set((state) => ({ snapshots: { ...state.snapshots, [mode]: snapshot } })),
      clearSnapshot: (mode) =>
        set((state) => ({ snapshots: { ...state.snapshots, [mode]: undefined } })),
    }),
    {
      name: 'saves',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({ snapshots: state.snapshots }),
    },
  ),
);
