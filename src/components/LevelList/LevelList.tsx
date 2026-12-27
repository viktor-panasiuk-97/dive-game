import { LevelCard } from '@/components/LevelCard';
import { ShopList } from '@/components/ShopList';
import { LEVEL_IDS } from '@/constants/levels';
import { useLevelEntry } from '@/hooks/useLevelEntry';

export function LevelList() {
  const { canEnter, enter } = useLevelEntry();

  return (
    <ShopList>
      {LEVEL_IDS.map((levelId) => (
        <LevelCard
          key={levelId}
          levelId={levelId}
          affordable={canEnter(levelId)}
          onEnter={() => enter(levelId)}
        />
      ))}
    </ShopList>
  );
}
