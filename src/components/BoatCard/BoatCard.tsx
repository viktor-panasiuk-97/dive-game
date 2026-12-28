import { ShopCard } from '@/components/ShopCard';
import { BOATS, type Boat } from '@/constants/boats';
import { useBoatStats } from '@/hooks/useBoatStats';
import { useInventoryStore } from '@/store';

type BoatCardProps = {
  boat: Boat;
};

export function BoatCard({ boat }: BoatCardProps) {
  const config = BOATS[boat];
  const owned = useInventoryStore((state) => state.boats.includes(boat));
  const addBoat = useInventoryStore((state) => state.addBoat);
  const stats = useBoatStats(boat);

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
