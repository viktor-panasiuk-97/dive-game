import { StyleSheet, Text, View } from 'react-native';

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
      <Text style={[styles.text, styles.value, bold && styles.bold]}>{price}</Text>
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
  bold: {
    fontWeight: 'bold',
  },
});
