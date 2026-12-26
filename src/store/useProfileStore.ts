import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { persistStorage } from './storage';

type ProfileState = {
  credits: number;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    () => ({
      credits: 0,
    }),
    {
      name: 'profile',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({ credits: state.credits }),
    },
  ),
);
