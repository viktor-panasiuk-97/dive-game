import { useState } from 'react';

import { INTRO_LEVEL, type LevelId, LEVELS } from '@/constants/levels';
import type { Submarine } from '@/constants/submarines';
import { useInventoryStore, useProfileStore, useSaveStore } from '@/store';
import { getRepairPrice } from '@/utils/getRepairPrice';
import { getSubmarineModules } from '@/utils/getSubmarineModules';

type Visit = {
  submarine: Submarine;
  /** Credits the dive adds and costs, applied before the repair is paid. */
  balance: number;
  /** Absent when no dive follows the repair. */
  dive?: () => void;
};

/** Offers to repair a damaged submarine before a new dive. */
export function useMechanic() {
  const [visit, setVisit] = useState<Visit | null>(null);
  const selected = useInventoryStore((state) => state.selectedSubmarine);
  const submarine = visit?.submarine ?? selected;
  const condition = useInventoryStore((state) => state.conditions[submarine] ?? 1);
  const levels = useInventoryStore((state) => state.upgrades[submarine]);
  const setCondition = useInventoryStore((state) => state.setCondition);
  const credits = useProfileStore((state) => state.credits);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const price = getRepairPrice(submarine, levels, condition);

  const request = (levelId: LevelId, dive: () => void, cargoValue = 0) => {
    const { selectedSubmarine, conditions } = useInventoryStore.getState();

    if (levelId === INTRO_LEVEL || (conditions[selectedSubmarine] ?? 1) >= 1) {
      dive();
      return;
    }

    setVisit({
      submarine: selectedSubmarine,
      balance: cargoValue - LEVELS[levelId].price,
      dive,
    });
  };

  const skip = () => {
    setVisit(null);
    visit?.dive?.();
  };

  const repair = () => {
    skip();
    // Paid after the dive, which can add the saved dive's cargo value.
    if (!spendCredits(price)) return;

    setCondition(submarine, 1);
    if (!visit?.dive) repairSavedDive();
  };

  // Otherwise continuing the saved dive brings the damage back.
  const repairSavedDive = () => {
    const { snapshots, setSnapshot } = useSaveStore.getState();
    const snapshot = snapshots.regular;

    if (snapshot?.submarine !== submarine) return;

    setSnapshot('regular', { ...snapshot, health: getSubmarineModules(submarine, levels).body });
  };

  return {
    asks: visit !== null,
    condition,
    price,
    affordable: !!visit && credits + visit.balance >= price,
    divesAfter: !!visit?.dive,
    request,
    open: (opened: Submarine) => setVisit({ submarine: opened, balance: 0 }),
    repair,
    skip,
    cancel: () => setVisit(null),
  };
}
