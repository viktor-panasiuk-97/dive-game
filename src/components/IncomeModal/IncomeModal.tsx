import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import { PriceTag } from '@/components/PriceTag';

type IncomeModalProps = {
  income: number; // credits
  onClose: () => void;
};

export function IncomeModal({ income, onClose }: IncomeModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onClose} style={styles.window}>
      <Text style={styles.title}>{t('incomeModal.title')}</Text>
      <PriceTag
        text={t('incomeModal.income', { value: income })}
        accessibilityLabel={t('incomeModal.incomeLabel', { value: income })}
        textStyle={styles.income}
      />
      <Button title={t('incomeModal.close')} onPress={onClose} variant="filled" />
    </ModalWindow>
  );
}

const styles = StyleSheet.create({
  window: {
    gap: 12, // dp
    padding: 24, // dp
  },
  title: {
    fontSize: 22,
    color: '#ffffff',
  },
  income: {
    fontWeight: 'normal',
    fontSize: 18,
    color: '#ffffff',
  },
});
