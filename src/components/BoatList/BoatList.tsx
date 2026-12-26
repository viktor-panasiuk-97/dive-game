import { BoatCard } from '@/components/BoatCard';
import { ShopList } from '@/components/ShopList';
import { BOAT_IDS } from '@/constants/boats';

export function BoatList() {
  return (
    <ShopList>
      {BOAT_IDS.map((boat) => (
        <BoatCard key={boat} boat={boat} />
      ))}
    </ShopList>
  );
}
