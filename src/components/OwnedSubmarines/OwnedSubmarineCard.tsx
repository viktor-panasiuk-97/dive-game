import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { SubmarineDrill } from '@/components/SubmarineDrill';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { useSubmarineStats } from '@/hooks/useSubmarineStats';
import { useInventoryStore } from '@/store';

const DRILL_SCALE = 0.4; // dp per sheet px, as the body image is 80 dp high

type OwnedSubmarineCardProps = {
  submarine: Submarine;
};

export function OwnedSubmarineCard({ submarine }: OwnedSubmarineCardProps) {
  const { t } = useTranslation();
  const selected = useInventoryStore((state) => state.selectedSubmarine === submarine);
  const showCheckbox = useInventoryStore((state) => state.submarines.length > 1);
  const selectSubmarine = useInventoryStore((state) => state.selectSubmarine);
  const levels = useInventoryStore((state) => state.upgrades[submarine]);
  const stats = useSubmarineStats(submarine, levels);

  return (
    <ProductCard
      name={SUBMARINES[submarine].name}
      sprite={SUBMARINES[submarine].sprite}
      stats={stats}
      selection={{ selected, showCheckbox, onSelect: () => selectSubmarine(submarine) }}
      overlay={<SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />}
    >
      <Button
        title={t('inventory.improve')}
        onPress={() => router.push({ pathname: '/upgrade', params: { submarine } })}
        variant="filled"
        size="small"
      />
    </ProductCard>
  );
}
