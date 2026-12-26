import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { persistStorage } from './storage';

type ProfileState = {
  credits: number;
  spendCredits: (amount: number) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      credits: 0,
      spendCredits: (amount) => set((state) => ({ credits: state.credits - amount })),
    }),
    {
      name: 'profile',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({ credits: state.credits }),
    },
  ),
);
