import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { persistStorage } from './storage';

type ProfileState = {
  credits: number;
  addCredits: (amount: number) => void;
  /** Returns `false`, spending nothing, if there are not enough credits. */
  spendCredits: (amount: number) => boolean;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      credits: 0,
      addCredits: (amount) => set((state) => ({ credits: state.credits + amount })),
      spendCredits: (amount) => {
        if (get().credits < amount) return false;

        set((state) => ({ credits: state.credits - amount }));
        return true;
      },
    }),
    {
      name: 'profile',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({ credits: state.credits }),
    },
  ),
);
