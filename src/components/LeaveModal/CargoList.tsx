import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';

import type { Resource } from '@/constants/resources';
import { CargoRow } from './CargoRow';

type CargoListProps = {
  rows: { name: Resource; weight: number; price: number }[];
  totalWeight: number; // kg
  totalPrice: number; // credits
};

export function CargoList({ rows, totalWeight, totalPrice }: CargoListProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <CargoRow
        name={t('leaveModal.resource')}
        weight={t('leaveModal.weight')}
        price={t('leaveModal.price')}
        bold
      />
      <ScrollView style={styles.rows}>
        {rows.map(({ name, weight, price }) => (
          <CargoRow key={name} name={t(`resourceNames.${name}`)} weight={weight} price={price} />
        ))}
      </ScrollView>
      <View style={styles.total}>
        <CargoRow name={t('leaveModal.total')} weight={totalWeight} price={totalPrice} bold />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexShrink: 1,
    width: 360, // dp
  },
  rows: {
    flexGrow: 0,
  },
  total: {
    borderTopWidth: 1, // dp
    borderColor: '#ffffff',
  },
});
