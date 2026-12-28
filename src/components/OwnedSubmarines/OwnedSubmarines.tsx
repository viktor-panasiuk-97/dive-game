import { ShopList } from '@/components/ShopList';
import { useInventoryStore } from '@/store';
import { OwnedSubmarineCard } from './OwnedSubmarineCard';

export function OwnedSubmarines() {
  const submarines = useInventoryStore((state) => state.submarines);

  return (
    <ShopList>
      {submarines.map((submarine) => (
        <OwnedSubmarineCard key={submarine} submarine={submarine} />
      ))}
    </ShopList>
  );
}
