import { useTranslation } from 'react-i18next';

import { ShopCard } from '@/components/ShopCard';
import { SubmarineDrill } from '@/components/SubmarineDrill';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { useInventoryStore } from '@/store';
import { getEnginePower } from '@/utils/getEnginePower';

const DRILL_SCALE = 0.5; // dp per sheet px, as the body image is 100 dp high

type SubmarineCardProps = {
  submarine: Submarine;
};

export function SubmarineCard({ submarine }: SubmarineCardProps) {
  const { t } = useTranslation();
  const config = SUBMARINES[submarine];
  const owned = useInventoryStore((state) => state.submarines.includes(submarine));
  const addSubmarine = useInventoryStore((state) => state.addSubmarine);
  const stats = [
    t('shop.stats.engine', { value: getEnginePower(config.engine) }),
    t('inventory.values.body', { value: config.health, depth: config.maxDepth }),
    t('shop.stats.gasoline', { value: config.gasolineCapacity }),
    t('shop.stats.air', { value: config.airCapacity }),
    t('shop.stats.trunk', { value: config.trunkCapacity }),
    t('shop.stats.drillSpeed', { value: config.drillSpeed }),
    t('shop.stats.burrHardness', { value: config.burrHardness }),
    t('shop.stats.radar', { value: config.radarRange }),
  ];

  return (
    <ShopCard
      name={config.name}
      price={config.price}
      sprite={config.sprite}
      stats={stats}
      owned={owned}
      onBuy={() => addSubmarine(submarine)}
      overlay={<SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />}
    />
  );
}
