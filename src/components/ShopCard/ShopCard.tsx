import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

import { SPRITE_SOURCES } from '@/game/spriteSources';

type ShopCardProps = {
  name: string;
  price: number; // credits
  sprite: keyof typeof SPRITE_SOURCES;
  stats: string[];
  /** Drawn centered over the image. */
  overlay?: ReactNode;
};

export function ShopCard({ name, price, sprite, stats, overlay }: ShopCardProps) {
  const { t } = useTranslation();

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
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 200, // dp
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
});
