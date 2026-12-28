import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';

type IncomeModalProps = {
  income: number; // credits
  onClose: () => void;
};

export function IncomeModal({ income, onClose }: IncomeModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onClose} style={styles.window}>
      <Text style={styles.title}>{t('incomeModal.title')}</Text>
      <Text style={styles.income}>{t('incomeModal.income', { value: income })}</Text>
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
    fontSize: 18,
    color: '#ffffff',
  },
});
