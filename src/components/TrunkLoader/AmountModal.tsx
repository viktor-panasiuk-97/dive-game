import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import { QuantitySelector } from '@/components/QuantitySelector';
import type { ShopItem } from '@/constants/shopItems';

type AmountModalProps = {
  item: ShopItem;
  amount: number;
  max: number;
  onChange: (amount: number) => void;
  onConfirm: () => void;
  onCancel: () => void;
};

export function AmountModal({
  item,
  amount,
  max,
  onChange,
  onConfirm,
  onCancel,
}: AmountModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onCancel} style={styles.window}>
      <Text style={styles.title}>{t(`shop.items.${item}.title`)}</Text>
      <QuantitySelector
        value={amount}
        max={max}
        accessibilityLabel={t('shop.quantity')}
        onChange={onChange}
      />
      <View style={styles.actions}>
        <Button title={t('inventory.cancel')} onPress={onCancel} variant="filled" />
        <Button
          title={t('inventory.move')}
          onPress={onConfirm}
          disabled={amount < 1}
          variant="filled"
        />
      </View>
    </ModalWindow>
  );
}

const styles = StyleSheet.create({
  window: {
    gap: 16, // dp
    padding: 16, // dp
  },
  title: {
    fontSize: 22,
    color: '#ffffff',
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
