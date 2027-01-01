import { router } from 'expo-router';

import { ProductCard } from '@/components/ProductCard';
import { SubmarineDrill } from '@/components/SubmarineDrill';
import { TemporaryRepairButton } from '@/components/TemporaryRepairButton';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { useSubmarineStats } from '@/hooks/useSubmarineStats';
import { useInventoryStore } from '@/store';

const DRILL_SCALE = 0.4; // dp per sheet px, as the body image is 80 dp high

type OwnedSubmarineCardProps = {
  submarine: Submarine;
  onRepair: () => void;
};

export function OwnedSubmarineCard({ submarine, onRepair }: OwnedSubmarineCardProps) {
  const selected = useInventoryStore((state) => state.selectedSubmarine === submarine);
  const showCheckbox = useInventoryStore((state) => state.submarines.length > 1);
  const selectSubmarine = useInventoryStore((state) => state.selectSubmarine);
  const levels = useInventoryStore((state) => state.upgrades[submarine]);
  const condition = useInventoryStore((state) => state.conditions[submarine] ?? 1);
  const stats = useSubmarineStats(submarine, levels, true);

  return (
    <ProductCard
      name={SUBMARINES[submarine].name}
      sprite={SUBMARINES[submarine].sprite}
      stats={stats}
      condition={condition}
      corner={condition < 1 && <TemporaryRepairButton onPress={onRepair} />}
      selection={{ selected, showCheckbox, onSelect: () => selectSubmarine(submarine) }}
      overlay={<SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />}
      onUpgrade={() => router.push({ pathname: '/upgrade', params: { submarine } })}
    />
  );
}
