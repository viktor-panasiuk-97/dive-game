import { create } from 'zustand';

type DiveIncomeState = {
  /** Credits earned by the expedition just left, `null` once shown. */
  income: number | null;
  setIncome: (income: number | null) => void;
};

export const useDiveIncomeStore = create<DiveIncomeState>()((set) => ({
  income: null,
  setIncome: (income) => set({ income }),
}));
