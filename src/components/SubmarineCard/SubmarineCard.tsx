import { ShopCard } from '@/components/ShopCard';
import { SubmarineDrill } from '@/components/SubmarineDrill';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { useSubmarineStats } from '@/hooks/useSubmarineStats';
import { useInventoryStore } from '@/store';

const DRILL_SCALE = 0.4; // dp per sheet px, as the body image is 80 dp high

type SubmarineCardProps = {
  submarine: Submarine;
};

export function SubmarineCard({ submarine }: SubmarineCardProps) {
  const config = SUBMARINES[submarine];
  const owned = useInventoryStore((state) => state.submarines.includes(submarine));
  const addSubmarine = useInventoryStore((state) => state.addSubmarine);
  const stats = useSubmarineStats(submarine);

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
