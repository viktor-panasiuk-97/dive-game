import { UiFrameContext } from '@engine/ui/uiScaleContext';
import { type ReactNode, useContext } from 'react';
import { View } from 'react-native';
import { Draggable } from 'react-native-reanimated-dnd';

import type { DraggedItem } from './useItemDrag';

const HOLD_DELAY = 100; // ms, so a swipe still scrolls the list

type DraggableItemProps = DraggedItem & {
  disabled?: boolean;
  children: ReactNode;
};

/** Its `Draggable.Handle` child starts the drag. */
export function DraggableItem({ item, from, disabled, children }: DraggableItemProps) {
  const scale = useContext(UiFrameContext)?.scale ?? 1;

  // The drag offset is in screen px: the UI scale is undone around it and restored inside,
  // otherwise the card outruns the finger on scaled screens.
  return (
    <View style={{ transform: [{ scale: 1 / scale }] }}>
      <Draggable<DraggedItem>
        data={{ item, from }}
        dragDisabled={disabled}
        preDragDelay={HOLD_DELAY}
        collisionAlgorithm="center"
      >
        <View style={{ transform: [{ scale }] }}>{children}</View>
      </Draggable>
    </View>
  );
}
