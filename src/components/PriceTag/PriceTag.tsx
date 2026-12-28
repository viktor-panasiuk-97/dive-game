import { Image, type StyleProp, StyleSheet, Text, type TextStyle, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';

type PriceTagProps = {
  text: string;
  /** Names the currency, which the icon stands for. */
  accessibilityLabel: string;
  /** Replaces the bold white look of the shop cards. */
  textStyle?: StyleProp<TextStyle>;
};

export function PriceTag({ text, accessibilityLabel, textStyle }: PriceTagProps) {
  return (
    <View style={styles.root} accessible accessibilityLabel={accessibilityLabel}>
      <Text style={[styles.text, textStyle]}>{text}</Text>
      <Image source={coin} style={styles.icon} fadeDuration={0} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // dp
  },
  text: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  icon: {
    width: 18, // dp
    height: 18, // dp
  },
});
