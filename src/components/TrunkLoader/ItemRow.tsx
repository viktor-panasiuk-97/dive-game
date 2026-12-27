import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';

type ItemRowProps = {
  item: ShopItem;
  count: number;
  sign: '+' | '−';
  /** Read instead of the sign. */
  actionLabel: string;
  disabled?: boolean;
  onPress: () => void;
};

export function ItemRow({ item, count, sign, actionLabel, disabled, onPress }: ItemRowProps) {
  const { t } = useTranslation();
  const title = t(`shop.items.${item}.title`);

  return (
    <View style={styles.root}>
      <View style={styles.info}>
        <Text style={styles.name}>{`${title} ×${count}`}</Text>
        <Text style={styles.weight}>{t('shop.weight', { value: SHOP_ITEMS[item].weight })}</Text>
      </View>
      <Button
        title={sign}
        accessibilityLabel={`${actionLabel}: ${title}`}
        onPress={onPress}
        disabled={disabled}
        variant="filled"
        size="square"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // dp
    padding: 8, // dp
    backgroundColor: 'rgba(36, 112, 163, 0.4)',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  weight: {
    fontSize: 12,
    color: '#ffffff',
  },
});
