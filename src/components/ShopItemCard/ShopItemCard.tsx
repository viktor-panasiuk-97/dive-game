import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';
import { useBuyItem } from '@/hooks/useBuyItem';
import { QuantityInput } from './QuantityInput';

type ShopItemCardProps = {
  item: ShopItem;
};

export function ShopItemCard({ item }: ShopItemCardProps) {
  const { t } = useTranslation();
  const { price, weight } = SHOP_ITEMS[item];
  const { quantity, changeQuantity, total, canBuy, buy } = useBuyItem(item);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>{t(`shop.items.${item}.title`)}</Text>
      <Text style={styles.text}>{t(`shop.items.${item}.description`)}</Text>
      <Text style={styles.price}>{t('shop.price', { value: price })}</Text>
      <Text style={styles.text}>{t('shop.weight', { value: weight })}</Text>
      <QuantityInput label={t('shop.quantity')} value={quantity} onChange={changeQuantity} />
      <Text style={styles.price}>{t('shop.total', { value: total })}</Text>
      <View style={styles.action}>
        <Button
          title={t('shop.buy')}
          onPress={buy}
          disabled={!canBuy}
          changesCredits
          variant="filled"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 224, // dp
    padding: 12, // dp
    borderRadius: 12, // dp
    alignItems: 'center',
    gap: 2, // dp
    backgroundColor: '#d9e6f2',
  },
  title: {
    fontSize: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 13,
    textAlign: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  action: {
    marginTop: 8, // dp
    alignSelf: 'stretch',
  },
});
