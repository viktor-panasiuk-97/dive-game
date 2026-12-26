import { Image, StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';

type CargoRowProps = {
  name: string;
  weight: string | number;
  price: string | number;
  bold?: boolean;
};

export function CargoRow({ name, weight, price, bold = false }: CargoRowProps) {
  return (
    <View style={styles.root}>
      <Text style={[styles.text, styles.name, bold && styles.bold]}>{name}</Text>
      <Text style={[styles.text, styles.value, bold && styles.bold]}>{weight}</Text>
      <View style={[styles.value, styles.price]}>
        <Text style={[styles.text, bold && styles.bold]}>{price}</Text>
        {typeof price === 'number' && <Image source={coin} style={styles.icon} fadeDuration={0} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    paddingVertical: 2, // dp
  },
  text: {
    fontSize: 15,
    color: '#ffffff',
  },
  name: {
    flex: 1,
  },
  value: {
    width: 100, // dp
    textAlign: 'right',
  },
  price: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 4, // dp
  },
  icon: {
    width: 16, // dp
    height: 16, // dp
  },
  bold: {
    fontWeight: 'bold',
  },
});
