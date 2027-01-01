import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { FittedSprite } from '@engine/ui/Sprite/FittedSprite';
import type { SpriteIcon } from '@engine/ui/Sprite/Sprite';

import { Card } from '@/components/Card';
import { PriceTag } from '@/components/PriceTag';

const ICON_SIZE = 56; // dp

type GuideEntryProps = {
  icon: SpriteIcon;
  name: string;
  description?: string;
  /** An object is an amount of credits, shown with the coin. */
  stats: (string | { text: string; accessibilityLabel: string })[];
  /** Shown under the texts. */
  children?: ReactNode;
  /** For overlays, so nothing behind shows through. */
  solid?: boolean;
};

export function GuideEntry({ icon, name, description, stats, children, solid }: GuideEntryProps) {
  return (
    <Card style={styles.root} solid={solid}>
      <FittedSprite icon={icon} size={ICON_SIZE} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        {stats.map((stat) =>
          typeof stat === 'string' ? (
            <Text key={stat} style={styles.stat}>
              {stat}
            </Text>
          ) : (
            <PriceTag key={stat.text} {...stat} textStyle={styles.price} />
          ),
        )}
        {description && <Text style={styles.description}>{description}</Text>}
        {children}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
    width: 260, // dp
    padding: 8, // dp
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  stat: {
    fontSize: 13,
    color: '#ffffff',
  },
  price: {
    fontSize: 13,
    fontWeight: 'normal',
  },
  description: {
    marginTop: 4, // dp
    fontSize: 12,
    color: '#ffffff',
  },
});
