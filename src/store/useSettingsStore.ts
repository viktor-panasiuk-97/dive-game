import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { SoundLevelSource } from '@engine/audio/types';
import type { FrameRate } from '@engine/constants/frameRates';
import { clamp } from '@engine/math/clamp';

import {
  getDefaultGraphicsPreset,
  GRAPHICS_PRESET_SETTINGS,
  type GraphicsPreset,
} from '@/constants/graphicsPresets';
import type { GraphicsQuality } from '@/constants/graphicsQuality';
import type { Language } from '@/constants/languages';
import { persistStorage } from './storage';

export const MIN_BRIGHTNESS = 10;
const DEFAULT_BRIGHTNESS = 50;
const DEFAULT_GRAPHICS_PRESET = getDefaultGraphicsPreset();

type SettingsState = {
  language: Language | null; // null follows the device language
  musicLevel: number; // 0–100
  soundsLevel: number; // 0–100
  brightnessLevel: number; // 10–100
  graphicsPreset: GraphicsPreset;
  graphicsQuality: GraphicsQuality;
  frameRate: FrameRate;
  fpsMonitor: boolean;
  drillVibration: boolean;
  introSeen: boolean; // the main menu tour was offered
  introDiveRewarded: boolean; // the introduction dive's cargo was paid for
  setLanguage: (language: Language) => void;
  setMusicLevel: (musicLevel: number) => void;
  setSoundsLevel: (soundsLevel: number) => void;
  setBrightnessLevel: (brightnessLevel: number) => void;
  setGraphicsPreset: (graphicsPreset: GraphicsPreset) => void;
  setGraphicsQuality: (graphicsQuality: GraphicsQuality) => void;
  setFrameRate: (frameRate: FrameRate) => void;
  setFpsMonitor: (fpsMonitor: boolean) => void;
  setDrillVibration: (drillVibration: boolean) => void;
  markIntroSeen: () => void;
  resetIntro: () => void;
  markIntroDiveRewarded: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: null,
      musicLevel: 100,
      soundsLevel: 100,
      brightnessLevel: DEFAULT_BRIGHTNESS,
      graphicsPreset: DEFAULT_GRAPHICS_PRESET,
      ...GRAPHICS_PRESET_SETTINGS[DEFAULT_GRAPHICS_PRESET],
      fpsMonitor: false,
      drillVibration: true,
      introSeen: false,
      introDiveRewarded: false,
      setLanguage: (language) => set({ language }),
      setMusicLevel: (musicLevel) => set({ musicLevel: clamp(musicLevel, 0, 100) }),
      setSoundsLevel: (soundsLevel) => set({ soundsLevel: clamp(soundsLevel, 0, 100) }),
      setBrightnessLevel: (brightnessLevel) =>
        set({ brightnessLevel: clamp(brightnessLevel, MIN_BRIGHTNESS, 100) }),
      setGraphicsPreset: (graphicsPreset) =>
        set(
          graphicsPreset === 'custom'
            ? { graphicsPreset }
            : { graphicsPreset, ...GRAPHICS_PRESET_SETTINGS[graphicsPreset] },
        ),
      setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),
      setFrameRate: (frameRate) => set({ frameRate }),
      setFpsMonitor: (fpsMonitor) => set({ fpsMonitor }),
      setDrillVibration: (drillVibration) => set({ drillVibration }),
      markIntroSeen: () => set({ introSeen: true }),
      resetIntro: () => set({ introSeen: false }),
      markIntroDiveRewarded: () => set({ introDiveRewarded: true }),
    }),
    {
      name: 'settings',
      storage: persistStorage,
      version: 1,
      partialize: (state) => ({
        language: state.language,
        musicLevel: state.musicLevel,
        soundsLevel: state.soundsLevel,
        brightnessLevel: state.brightnessLevel,
        graphicsPreset: state.graphicsPreset,
        graphicsQuality: state.graphicsQuality,
        frameRate: state.frameRate,
        fpsMonitor: state.fpsMonitor,
        drillVibration: state.drillVibration,
        introSeen: state.introSeen,
        introDiveRewarded: state.introDiveRewarded,
      }),
    },
  ),
);

export const getSoundsLevel = () => useSettingsStore.getState().soundsLevel;

export const SOUNDS_LEVEL: SoundLevelSource = {
  getLevel: getSoundsLevel,
  subscribe: (listener) => useSettingsStore.subscribe(listener),
};
