import { ShopList } from '@/components/ShopList';
import { useInventoryStore } from '@/store';
import { OwnedBoatCard } from './OwnedBoatCard';

export function OwnedBoats() {
  const boats = useInventoryStore((state) => state.boats);

  return (
    <ShopList>
      {boats.map((boat) => (
        <OwnedBoatCard key={boat} boat={boat} />
      ))}
    </ShopList>
  );
}
