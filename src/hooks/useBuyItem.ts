import { useState } from 'react';

import { SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';
import { useInventoryStore, useProfileStore } from '@/store';

/** Quantity chosen for a shop item and buying that many. */
export function useBuyItem(item: ShopItem) {
  const [quantity, setQuantity] = useState(1);
  const credits = useProfileStore((state) => state.credits);
  const spendCredits = useProfileStore((state) => state.spendCredits);
  const addItems = useInventoryStore((state) => state.addItems);
  const total = quantity * SHOP_ITEMS[item].price;
  const canBuy = quantity > 0 && credits >= total;

  const buy = () => {
    if (!canBuy || !spendCredits(total)) return;

    addItems(item, quantity);
    setQuantity(1);
  };

  return { quantity, changeQuantity: setQuantity, total, canBuy, buy };
}
