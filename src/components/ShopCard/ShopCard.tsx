import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useProfileStore } from '@/store';

type ShopCardProps = {
  name: string;
  price: number; // credits
  sprite: keyof typeof SPRITE_SOURCES;
  stats: { label: string; value: string }[];
  owned: boolean;
  onBuy: () => void;
  /** Drawn centered over the image. */
  overlay?: ReactNode;
};

export function ShopCard({ name, price, sprite, stats, owned, onBuy, overlay }: ShopCardProps) {
  const { t } = useTranslation();
  const affordable = useProfileStore((state) => state.credits >= price);
  const spendCredits = useProfileStore((state) => state.spendCredits);

  const buy = () => {
    if (spendCredits(price)) onBuy();
  };

  return (
    <ProductCard
      name={name}
      sprite={sprite}
      stats={stats}
      price={t('shop.price', { value: price })}
      overlay={overlay}
    >
      {owned ? (
        <Text style={styles.owned}>{t('shop.own')}</Text>
      ) : (
        <Button
          title={t('shop.buy')}
          onPress={buy}
          disabled={!affordable}
          changesCredits
          variant="filled"
          size="small"
        />
      )}
    </ProductCard>
  );
}

const styles = StyleSheet.create({
  owned: {
    paddingVertical: 4, // dp
    marginBottom: 8, // dp
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
