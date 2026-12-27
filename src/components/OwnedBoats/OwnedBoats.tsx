import { InventoryCard } from '@/components/InventoryCard';
import { ShopList } from '@/components/ShopList';
import { BOATS } from '@/constants/boats';
import { useInventoryStore } from '@/store';

export function OwnedBoats() {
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
          onSelect={() => selectBoat(boat)}
        />
      ))}
    </ShopList>
  );
}
