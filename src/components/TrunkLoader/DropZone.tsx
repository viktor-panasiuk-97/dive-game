import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { Droppable } from 'react-native-reanimated-dnd';

import type { DraggedItem } from './useItemDrag';

type DropZoneProps = {
  /** A card of the other column is dragged, so the zone is outlined. */
  highlighted: boolean;
  /** Its own card is dragged, so the zone is drawn over the other one. */
  raised: boolean;
  onDrop: (dragged: DraggedItem) => void;
  children: ReactNode;
};

export function DropZone({ highlighted, raised, onDrop, children }: DropZoneProps) {
  return (
    <Droppable<DraggedItem>
      onDrop={onDrop}
      // The library never frees the slot of a remounted card, so a limit would block later drops.
      capacity={Infinity}
      style={[styles.root, highlighted && styles.highlighted, raised && styles.raised]}
      activeStyle={raised ? undefined : styles.active}
    >
      {children}
    </Droppable>
  );
}

const styles = StyleSheet.create({
  root: {
    borderWidth: 2, // dp
    borderRadius: 8, // dp
    borderColor: 'transparent',
  },
  highlighted: {
    borderStyle: 'dashed',
    borderColor: '#ffffff',
  },
  raised: {
    zIndex: 1,
  },
  active: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
});
