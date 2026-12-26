import { SubmarineCard } from '@/components/SubmarineCard';
import { ShopList } from '@/components/ShopList';
import { SUBMARINE_IDS } from '@/constants/submarines';

export function SubmarineList() {
  return (
    <ShopList>
      {SUBMARINE_IDS.map((submarine) => (
        <SubmarineCard key={submarine} submarine={submarine} />
      ))}
    </ShopList>
  );
}
