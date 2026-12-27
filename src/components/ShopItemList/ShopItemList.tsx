import { ShopItemCard } from '@/components/ShopItemCard';
import { ShopList } from '@/components/ShopList';
import { SHOP_ITEM_IDS } from '@/constants/shopItems';

export function ShopItemList() {
  return (
    <ShopList>
      {SHOP_ITEM_IDS.map((item) => (
        <ShopItemCard key={item} item={item} />
      ))}
    </ShopList>
  );
}
