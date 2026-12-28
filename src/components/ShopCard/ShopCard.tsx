import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useProfileStore } from '@/store';

type ShopCardProps = {
  name: string;
  price: number; // credits
  sprite: keyof typeof SPRITE_SOURCES;
  stats: string[];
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
    <View style={styles.root}>
      <View>
        <Image source={SPRITE_SOURCES[sprite].source} style={styles.image} resizeMode="contain" />
        <View style={styles.overlay}>{overlay}</View>
      </View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>{t('shop.price', { value: price })}</Text>
      {stats.map((stat) => (
        <Text key={stat} style={styles.stat}>
          {stat}
        </Text>
      ))}
      <View style={styles.action}>
        {owned ? (
          <Text style={styles.owned}>{t('shop.own')}</Text>
        ) : (
          <Button
            title={t('shop.buy')}
            onPress={buy}
            disabled={!affordable}
            changesCredits
            variant="filled"
          />
        )}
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
  image: {
    width: 120, // dp
    height: 100, // dp
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 20,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  stat: {
    fontSize: 13,
    textAlign: 'center',
  },
  action: {
    marginTop: 8, // dp
    minHeight: 48, // dp
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  owned: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
