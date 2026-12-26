import { Sprite } from '@engine/ui/Sprite/Sprite';
import { useTranslation } from 'react-i18next';

import { ShopCard } from '@/components/ShopCard';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useInventoryStore } from '@/store';

const FRAME_SIZE = 200; // sheet px
const FRAMES = 6;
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
    t('shop.stats.gasoline', { value: config.gasolineCapacity }),
    t('shop.stats.air', { value: config.airCapacity }),
    t('shop.stats.trunk', { value: config.trunkCapacity }),
  ];

  const drillSheet = {
    source: SPRITE_SOURCES[config.drillSprite].source,
    width: FRAME_SIZE * FRAMES,
    height: FRAME_SIZE,
    cellWidth: FRAME_SIZE,
  };

  return (
    <ShopCard
      name={config.name}
      price={config.price}
      sprite={config.sprite}
      stats={stats}
      owned={owned}
      onBuy={() => addSubmarine(submarine)}
      overlay={<Sprite sheet={drillSheet} scale={DRILL_SCALE} />}
    />
  );
}
