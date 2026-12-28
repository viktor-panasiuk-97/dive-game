import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { BOATS, type Boat } from '@/constants/boats';
import { useBoatStats } from '@/hooks/useBoatStats';
import { useInventoryStore } from '@/store';

type OwnedBoatCardProps = {
  boat: Boat;
};

export function OwnedBoatCard({ boat }: OwnedBoatCardProps) {
  const { t } = useTranslation();
  const selected = useInventoryStore((state) => state.selectedBoat === boat);
  const showCheckbox = useInventoryStore((state) => state.boats.length > 1);
  const selectBoat = useInventoryStore((state) => state.selectBoat);
  const levels = useInventoryStore((state) => state.boatUpgrades[boat]);
  const stats = useBoatStats(boat, levels);

  return (
    <ProductCard
      name={BOATS[boat].name}
      sprite={BOATS[boat].sprite}
      stats={stats}
      selection={{ selected, showCheckbox, onSelect: () => selectBoat(boat) }}
    >
      <Button
        title={t('inventory.improve')}
        onPress={() => router.push({ pathname: '/upgrade', params: { boat } })}
        variant="filled"
        size="small"
      />
    </ProductCard>
  );
}
