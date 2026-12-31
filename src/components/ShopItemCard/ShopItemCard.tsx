import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { PriceTag } from '@/components/PriceTag';
import { ProductCard } from '@/components/ProductCard';
import { SHOP_ITEMS, type ShopItem } from '@/constants/shopItems';
import { useBuyItem } from '@/hooks/useBuyItem';
import { QuantityInput } from './QuantityInput';

const ITEM_SPRITES = {
  radarRepairBox: 'itemsRadarRepairBox',
  burrRepairBox: 'itemsBurrRepairBox',
  dynamite: 'itemsDynamite',
} as const;

type ShopItemCardProps = {
  item: ShopItem;
};

export function ShopItemCard({ item }: ShopItemCardProps) {
  const { t } = useTranslation();
  const { weight } = SHOP_ITEMS[item];
  const { quantity, changeQuantity, total, canBuy, buy } = useBuyItem(item);
  const stats = [
    { label: t('shop.stats.weight'), value: t('shop.statValues.weight', { value: weight }) },
  ];

  return (
    <ProductCard
      name={t(`shop.items.${item}.title`)}
      sprite={ITEM_SPRITES[item]}
      description={t(`shop.items.${item}.description`)}
      stats={stats}
    >
      <View style={styles.purchase}>
        <QuantityInput label={t('shop.quantity')} value={quantity} onChange={changeQuantity} />
        <PriceTag
          text={t('shop.total', { value: total })}
          accessibilityLabel={t('shop.totalLabel', { value: total })}
        />
        <View style={styles.buy}>
          <Button
            title={t('shop.buy')}
            onPress={buy}
            disabled={!canBuy}
            changesCredits
            variant="filled"
            size="small"
          />
        </View>
      </View>
    </ProductCard>
  );
}

const styles = StyleSheet.create({
  purchase: {
    alignItems: 'center',
    gap: 4, // dp
  },
  buy: {
    flexDirection: 'row',
    marginTop: -8, // dp
    paddingTop: 8, // dp
  },
});
