import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { SoundLevelSource } from '@engine/audio/types';
import { clamp } from '@engine/math/clamp';

import { persistStorage } from './storage';

type SettingsState = {
  musicLevel: number; // 0–100
  soundsLevel: number; // 0–100
  setMusicLevel: (musicLevel: number) => void;
  setSoundsLevel: (soundsLevel: number) => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      musicLevel: 100,
      soundsLevel: 100,
      setMusicLevel: (musicLevel) => set({ musicLevel: clamp(musicLevel, 0, 100) }),
      setSoundsLevel: (soundsLevel) => set({ soundsLevel: clamp(soundsLevel, 0, 100) }),
    }),
    {
      name: 'settings',
      storage: persistStorage,
      version: 1,
      partialize: ({ musicLevel, soundsLevel }) => ({ musicLevel, soundsLevel }),
    },
  ),
);

export const getSoundsLevel = () => useSettingsStore.getState().soundsLevel;

export const SOUNDS_LEVEL: SoundLevelSource = {
  getLevel: getSoundsLevel,
  subscribe: (listener) => useSettingsStore.subscribe(listener),
};
