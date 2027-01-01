import { LevelCard } from '@/components/LevelCard';
import { MechanicModal } from '@/components/MechanicModal';
import { ShopList } from '@/components/ShopList';
import { LEVEL_IDS } from '@/constants/levels';
import { useLevelEntry } from '@/hooks/useLevelEntry';
import { useMechanic } from '@/hooks/useMechanic';

export function LevelList() {
  const { canEnter, enter, cargoValue } = useLevelEntry();
  const mechanic = useMechanic();

  return (
    <ShopList>
      {LEVEL_IDS.map((levelId) => (
        <LevelCard
          key={levelId}
          levelId={levelId}
          affordable={canEnter(levelId)}
          onEnter={() => mechanic.request(levelId, () => enter(levelId), cargoValue)}
        />
      ))}
      {mechanic.asks && <MechanicModal mechanic={mechanic} />}
    </ShopList>
  );
}
