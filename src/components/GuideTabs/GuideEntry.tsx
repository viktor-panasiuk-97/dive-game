import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FittedSprite } from '@engine/ui/Sprite/FittedSprite';
import type { SpriteIcon } from '@engine/ui/Sprite/Sprite';

const ICON_SIZE = 56; // dp

type GuideEntryProps = {
  icon: SpriteIcon;
  name: string;
  description?: string;
  stats: string[];
  /** Shown under the texts. */
  children?: ReactNode;
};

export function GuideEntry({ icon, name, description, stats, children }: GuideEntryProps) {
  return (
    <View style={styles.root}>
      <FittedSprite icon={icon} size={ICON_SIZE} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        {stats.map((stat) => (
          <Text key={stat} style={styles.stat}>
            {stat}
          </Text>
        ))}
        {description && <Text style={styles.description}>{description}</Text>}
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
    width: 260, // dp
    padding: 8, // dp
    borderRadius: 12, // dp
    backgroundColor: '#d9e6f2',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  stat: {
    fontSize: 13,
  },
  description: {
    marginTop: 4, // dp
    fontSize: 12,
  },
});
