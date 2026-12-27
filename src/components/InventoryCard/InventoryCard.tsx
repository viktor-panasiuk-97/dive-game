import type { ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useClickSound } from '@/hooks/useClickSound';

type InventoryCardProps = {
  name: string;
  sprite: keyof typeof SPRITE_SOURCES;
  selected: boolean;
  onSelect: () => void;
  /** Drawn centered over the image. */
  overlay?: ReactNode;
  /** Controls under the selectable area. */
  children?: ReactNode;
};

export function InventoryCard({
  name,
  sprite,
  selected,
  onSelect,
  overlay,
  children,
}: InventoryCardProps) {
  const withClickSound = useClickSound();

  return (
    <View style={[styles.root, selected && styles.selected]}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ selected }}
        onPress={withClickSound(onSelect)}
        style={styles.select}
      >
        <View>
          <Image source={SPRITE_SOURCES[sprite].source} style={styles.image} resizeMode="contain" />
          <View style={styles.overlay}>{overlay}</View>
        </View>
        <Text style={styles.name}>{name}</Text>
      </Pressable>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 232, // dp
    padding: 12, // dp
    borderRadius: 12, // dp
    borderWidth: 4, // dp
    borderColor: 'transparent',
    gap: 8, // dp
    backgroundColor: '#d9e6f2',
  },
  selected: {
    borderColor: '#fb8c00',
  },
  select: {
    alignItems: 'center',
    gap: 2, // dp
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
});
