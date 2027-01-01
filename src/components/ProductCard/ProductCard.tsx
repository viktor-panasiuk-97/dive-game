import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { Checkbox } from '@/components/Checkbox';
import { ConditionBar } from '@/components/ConditionBar';
import { PriceTag } from '@/components/PriceTag';
import { StatRow } from '@/components/StatRow';
import { UpgradeButton } from '@/components/UpgradeButton';
import { SPRITE_SOURCES } from '@/game/spriteSources';
import { useClickSound } from '@/hooks/useClickSound';
import type { ProductStat } from '@/hooks/useProductStat';

type ProductCardProps = {
  name: string;
  sprite: keyof typeof SPRITE_SOURCES;
  stats: ProductStat[];
  /** Makes the card selectable. */
  selection?: {
    selected: boolean;
    onSelect: () => void;
    /** False when there is nothing else to select. */
    showCheckbox: boolean;
  };
  price?: number; // credits
  description?: string;
  /** Drawn centered over the image. */
  overlay?: ReactNode;
  /** Shows the upgrade button in the top left corner. */
  onUpgrade?: () => void;
  /** Drawn next to the upgrade button. */
  corner?: ReactNode;
  /** Hull share left, shown as a line at the top. */
  condition?: number; // 0–1
  /** Controls under the stats. */
  children?: ReactNode;
};

export function ProductCard({
  name,
  sprite,
  stats,
  selection,
  price,
  description,
  overlay,
  onUpgrade,
  corner,
  condition,
  children,
}: ProductCardProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();
  const selected = selection?.selected;

  const info = (
    <>
      <View style={styles.frame}>
        <Image source={SPRITE_SOURCES[sprite].source} style={styles.image} resizeMode="contain" />
        <View style={styles.overlay}>{overlay}</View>
      </View>
      <Text style={styles.name}>{name}</Text>
      {price !== undefined && (
        <PriceTag
          text={t('shop.price', { value: price })}
          accessibilityLabel={t('shop.priceLabel', { value: price })}
        />
      )}
      {description && <Text style={styles.description}>{description}</Text>}
      {stats.map((stat) => (
        <StatRow key={stat.label} {...stat} />
      ))}
    </>
  );

  return (
    <Card style={[styles.root, selected && styles.selected]}>
      {condition !== undefined && <ConditionBar condition={condition} />}
      {selection ? (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected }}
          onPress={withClickSound(selection.onSelect)}
          style={styles.info}
        >
          {info}
        </Pressable>
      ) : (
        <View style={styles.info}>{info}</View>
      )}
      {children && <View style={styles.actions}>{children}</View>}
      {onUpgrade && (
        <View style={styles.upgrade}>
          <UpgradeButton onPress={onUpgrade} />
          {corner}
        </View>
      )}
      {selection?.showCheckbox && (
        <View style={styles.checkbox}>
          <Checkbox
            checked={selection.selected}
            label={name}
            onChange={selection.onSelect}
            compact
          />
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  root: {
    width: 232, // dp
    padding: 12, // dp
    gap: 8, // dp
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selected: {
    backgroundColor: 'rgba(36, 112, 163, 0.8)',
    borderColor: '#ffffff',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    // Room for the small button's hit slop, which can't leave its parent.
    marginTop: -8, // dp
    paddingTop: 8, // dp
  },
  upgrade: {
    position: 'absolute',
    top: 0,
    left: 0,
    flexDirection: 'row',
    gap: 8, // dp
    // Room for the button's hit slop, which can't leave its parent.
    padding: 8, // dp
  },
  checkbox: {
    position: 'absolute',
    top: 8, // dp
    right: 8, // dp
  },
  info: {
    flexGrow: 1,
    alignItems: 'center',
    gap: 2, // dp
  },
  frame: {
    height: 44, // dp, crops the sprites' empty margins, the image overflows it evenly
    justifyContent: 'center',
  },
  image: {
    width: 96, // dp
    height: 80, // dp
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
  description: {
    fontSize: 13,
    textAlign: 'center',
    color: '#ffffff',
  },
});
