import { MechanicModal } from '@/components/MechanicModal';
import { ShopList } from '@/components/ShopList';
import { useMechanic } from '@/hooks/useMechanic';
import { useInventoryStore } from '@/store';
import { OwnedSubmarineCard } from './OwnedSubmarineCard';

export function OwnedSubmarines() {
  const submarines = useInventoryStore((state) => state.submarines);
  const mechanic = useMechanic();

  return (
    <ShopList>
      {submarines.map((submarine) => (
        <OwnedSubmarineCard
          key={submarine}
          submarine={submarine}
          onRepair={() => mechanic.open(submarine)}
        />
      ))}
      {mechanic.asks && <MechanicModal mechanic={mechanic} />}
    </ShopList>
  );
}
