import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { InventoryCard } from '@/components/InventoryCard';
import { ShopList } from '@/components/ShopList';
import { SubmarineDrill } from '@/components/SubmarineDrill';
import { SUBMARINES } from '@/constants/submarines';
import { useInventoryStore } from '@/store';

const DRILL_SCALE = 0.5; // dp per sheet px, as the body image is 100 dp high

export function OwnedSubmarines() {
  const { t } = useTranslation();
  const submarines = useInventoryStore((state) => state.submarines);
  const selected = useInventoryStore((state) => state.selectedSubmarine);
  const selectSubmarine = useInventoryStore((state) => state.selectSubmarine);

  return (
    <ShopList>
      {submarines.map((submarine) => (
        <InventoryCard
          key={submarine}
          name={SUBMARINES[submarine].name}
          sprite={SUBMARINES[submarine].sprite}
          selected={submarine === selected}
          showCheckbox={submarines.length > 1}
          onSelect={() => selectSubmarine(submarine)}
          overlay={<SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />}
        >
          <Button
            title={t('inventory.improve')}
            onPress={() => router.push({ pathname: '/upgrade', params: { submarine } })}
            variant="filled"
          />
        </InventoryCard>
      ))}
    </ShopList>
  );
}
