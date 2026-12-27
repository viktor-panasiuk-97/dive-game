import type { ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Checkbox } from '@/components/Checkbox';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useClickSound } from '@/hooks/useClickSound';

type InventoryCardProps = {
  name: string;
  sprite: keyof typeof SPRITE_SOURCES;
  selected: boolean;
  onSelect: () => void;
  /** False when there is nothing else to select. */
  showCheckbox: boolean;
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
  showCheckbox,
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
      {showCheckbox && (
        <View style={styles.checkbox}>
          <Checkbox checked={selected} label={name} onChange={onSelect} compact />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 232, // dp
    padding: 12, // dp
    gap: 8, // dp
    backgroundColor: 'rgba(36, 112, 163, 0.4)',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selected: {
    backgroundColor: 'rgba(36, 112, 163, 0.8)',
    borderColor: '#ffffff',
  },
  checkbox: {
    position: 'absolute',
    top: 8, // dp
    right: 8, // dp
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
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});
