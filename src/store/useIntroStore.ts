import { create } from 'zustand';

type IntroState = {
  index: number | null; // step of `INTRO_STEPS`, `null` without a tour
  isMoving: boolean; // the screen of the step is still opening
  detour: { path: string; offset: number } | null; // how far another screen is explained
  offersDive: boolean; // the tour was finished and asks about the introduction dive
  setOffersDive: (offersDive: boolean) => void;
  goTo: (index: number | null, isMoving?: boolean) => void;
  arrive: () => void;
  setDetour: (path: string, offset: number) => void;
};

export const useIntroStore = create<IntroState>()((set) => ({
  index: null,
  isMoving: false,
  detour: null,
  offersDive: false,
  setOffersDive: (offersDive) => set({ offersDive }),
  goTo: (index, isMoving = false) => set({ index, isMoving, detour: null }),
  arrive: () => set({ isMoving: false }),
  setDetour: (path, offset) => set({ detour: { path, offset } }),
}));
