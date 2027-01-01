import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import { DropProvider } from 'react-native-reanimated-dnd';

import { useTrunkLoader } from '@/hooks/useTrunkLoader';
import { AmountModal } from './AmountModal';
import { DraggableItem } from './DraggableItem';
import { ItemColumn } from './ItemColumn';
import { DropZone } from './DropZone';
import { ItemRow } from './ItemRow';
import { useAmountPrompt } from './useAmountPrompt';
import { useItemDrag } from './useItemDrag';

export function TrunkLoader() {
  const { t } = useTranslation();
  const { load, capacity, stored, loaded, loadItem, unloadItem, movableCount, moveItems } =
    useTrunkLoader();
  const { prompt, drop, changeAmount, confirm, cancel } = useAmountPrompt({
    movableCount: ({ item, from }) => movableCount(item, from),
    move: ({ item, from }, count) => moveItems(item, from, count),
  });
  const { dropProviderRef, dragFrom, dropCount, startDrag, endDrag, countDrop } = useItemDrag();

  return (
    <DropProvider ref={dropProviderRef} onDragStart={startDrag} onDragEnd={endDrag}>
      <View style={styles.root}>
        <Text style={styles.hint}>{t('inventory.dragHint')}</Text>
        <View style={styles.columns}>
          <DropZone
            highlighted={dragFrom === 'trunk'}
            raised={dragFrom === 'inventory'}
            onDrop={(dragged) => {
              if (dragged.from === 'trunk') drop(dragged);
              countDrop();
            }}
          >
            <ItemColumn title={t('inventory.title')} dragging={dragFrom === 'inventory'}>
              {stored.map(({ item, count, fits }) => (
                <DraggableItem
                  key={`${item}-${dropCount}`}
                  item={item}
                  from="inventory"
                  disabled={!fits}
                >
                  <ItemRow
                    item={item}
                    count={count}
                    disabled={!fits}
                    direction="right"
                    actionLabel={t('inventory.toTrunk')}
                    onPress={() => loadItem(item)}
                  />
                </DraggableItem>
              ))}
            </ItemColumn>
          </DropZone>
          <DropZone
            highlighted={dragFrom === 'inventory'}
            raised={dragFrom === 'trunk'}
            onDrop={(dragged) => {
              if (dragged.from === 'inventory') drop(dragged);
              countDrop();
            }}
          >
            <ItemColumn
              title={t('inventory.trunkLoad', { load, capacity })}
              dragging={dragFrom === 'trunk'}
            >
              {loaded.map(({ item, count }) => (
                <DraggableItem key={`${item}-${dropCount}`} item={item} from="trunk">
                  <ItemRow
                    item={item}
                    count={count}
                    direction="left"
                    actionLabel={t('inventory.toInventory')}
                    onPress={() => unloadItem(item)}
                  />
                </DraggableItem>
              ))}
            </ItemColumn>
          </DropZone>
        </View>
      </View>
      {prompt && (
        <AmountModal
          item={prompt.item}
          amount={prompt.amount}
          max={prompt.max}
          onChange={changeAmount}
          onConfirm={confirm}
          onCancel={cancel}
        />
      )}
    </DropProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    gap: 8, // dp
  },
  hint: {
    fontSize: 14,
    color: '#ffffff',
  },
  columns: {
    flex: 1,
    flexDirection: 'row',
    gap: 24, // dp
  },
});
