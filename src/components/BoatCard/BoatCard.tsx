import { useTranslation } from 'react-i18next';

import { ShopCard } from '@/components/ShopCard';
import { BOATS, type Boat } from '@/constants/boats';
import { useInventoryStore } from '@/store';

type BoatCardProps = {
  boat: Boat;
};

export function BoatCard({ boat }: BoatCardProps) {
  const { t } = useTranslation();
  const config = BOATS[boat];
  const owned = useInventoryStore((state) => state.boats.includes(boat));
  const addBoat = useInventoryStore((state) => state.addBoat);
  const stats = [
    t('shop.stats.gasoline', { value: config.gasolineCapacity }),
    t('shop.stats.air', { value: config.airCapacity }),
    t('shop.stats.trunk', { value: config.trunkCapacity }),
    t('shop.stats.gasolineRefill', { value: config.gasolineRefillRate }),
    t('shop.stats.airRefill', { value: config.airRefillRate }),
    t('shop.stats.unload', {
      value: config.unloadStep,
      seconds: config.unloadInterval / 1000,
    }),
  ];

  return (
    <ShopCard
      name={config.name}
      price={config.price}
      sprite={config.sprite}
      stats={stats}
      owned={owned}
      onBuy={() => addBoat(boat)}
    />
  );
}
