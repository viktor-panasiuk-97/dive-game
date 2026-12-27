import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { InventoryCard } from '@/components/InventoryCard';
import { ShopList } from '@/components/ShopList';
import { BOATS } from '@/constants/boats';
import { useInventoryStore } from '@/store';

export function OwnedBoats() {
  const { t } = useTranslation();
  const boats = useInventoryStore((state) => state.boats);
  const selected = useInventoryStore((state) => state.selectedBoat);
  const selectBoat = useInventoryStore((state) => state.selectBoat);

  return (
    <ShopList>
      {boats.map((boat) => (
        <InventoryCard
          key={boat}
          name={BOATS[boat].name}
          sprite={BOATS[boat].sprite}
          selected={boat === selected}
          showCheckbox={boats.length > 1}
          onSelect={() => selectBoat(boat)}
        >
          <Button
            title={t('inventory.improve')}
            onPress={() => router.push({ pathname: '/upgrade', params: { boat } })}
            variant="filled"
          />
        </InventoryCard>
      ))}
    </ShopList>
  );
}
