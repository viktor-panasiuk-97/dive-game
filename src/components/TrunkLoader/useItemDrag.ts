import { useRef, useState } from 'react';
import type { DropProviderRef } from 'react-native-reanimated-dnd';

import type { ShopItem } from '@/constants/shopItems';

export type ItemPlace = 'inventory' | 'trunk';

export type DraggedItem = {
  item: ShopItem;
  from: ItemPlace;
};

/** Drag state of the items and re-measuring of the drop zones. */
export function useItemDrag() {
  const dropProviderRef = useRef<DropProviderRef>(null);
  const [dragFrom, setDragFrom] = useState<ItemPlace | null>(null);
  // Remounts the rows after a drop, so a card that stays in its list returns to its place.
  const [dropCount, setDropCount] = useState(0);

  return {
    dropProviderRef,
    dragFrom,
    dropCount,
    startDrag: ({ from }: DraggedItem) => {
      dropProviderRef.current?.requestPositionUpdate();
      setDragFrom(from);
    },
    endDrag: () => setDragFrom(null),
    countDrop: () => setDropCount((count) => count + 1),
  };
}
