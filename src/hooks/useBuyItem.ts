import { useState } from 'react';

import { SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';
import { useInventoryStore, useProfileStore } from '@/store';

/** Quantity typed for a shop item and buying that many. */
export function useBuyItem(item: ShopItem) {
  const [quantity, setQuantity] = useState('1');
  const credits = useProfileStore((state) => state.credits);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const addItems = useInventoryStore((state) => state.addItems);
  const count = Number(quantity);
  const total = count * SHOP_ITEMS[item].price;
  const canBuy = count > 0 && credits >= total;

  const changeQuantity = (text: string) => setQuantity(text.replace(/\D/g, ''));

  const buy = () => {
    if (!canBuy) return;

    spendCredits(total);
    addItems(item, count);
    setQuantity('1');
  };

  return { quantity, changeQuantity, total, canBuy, buy };
}
