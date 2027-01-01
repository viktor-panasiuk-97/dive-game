import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Draggable } from 'react-native-reanimated-dnd';

import { Card } from '@/components/Card';
import { ChevronButton } from '@/components/ChevronButton';
import { ITEM_SPRITES, SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';
import { SPRITE_SOURCES } from '@/game/spriteSources';

type ItemRowProps = {
  item: ShopItem;
  count: number;
  /** Dims a card that can't be moved. */
  disabled?: boolean;
  direction: 'left' | 'right';
  actionLabel: string;
  onPress: () => void;
};

export function ItemRow({ item, count, disabled, direction, actionLabel, onPress }: ItemRowProps) {
  const { t } = useTranslation();
  const title = t(`shop.items.${item}.title`);

  return (
    <Card
      style={[styles.root, direction === 'left' && styles.reversed, disabled && styles.disabled]}
    >
      <Draggable.Handle style={[styles.info, direction === 'left' && styles.reversed]}>
        <Image
          source={SPRITE_SOURCES[ITEM_SPRITES[item]].source}
          style={styles.image}
          resizeMode="contain"
        />
        <View style={[styles.text, direction === 'left' && styles.alignedRight]}>
          <View style={styles.heading}>
            <Text style={[styles.name, styles.title]} numberOfLines={1}>
              {title}
            </Text>
            <Text style={[styles.name, styles.count]}>×{count}</Text>
          </View>
          <Text style={styles.weight}>{t('shop.weight', { value: SHOP_ITEMS[item].weight })}</Text>
        </View>
      </Draggable.Handle>
      <ChevronButton
        direction={direction}
        accessibilityLabel={`${actionLabel}: ${title}`}
        disabled={disabled}
        onPress={onPress}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
    padding: 8, // dp
  },
  reversed: {
    flexDirection: 'row-reverse',
  },
  alignedRight: {
    alignItems: 'flex-end',
  },
  disabled: {
    opacity: 0.5,
  },
  info: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
  },
  image: {
    width: 56, // dp
    height: 47, // dp
  },
  text: {
    flex: 1,
  },
  heading: {
    flexDirection: 'row',
    gap: 4, // dp
  },
  title: {
    flexShrink: 1,
  },
  name: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  count: {
    color: '#ffd54a',
  },
  weight: {
    fontSize: 12,
    color: '#ffffff',
  },
});
