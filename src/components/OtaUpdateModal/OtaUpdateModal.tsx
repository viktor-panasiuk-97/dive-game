import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';

type OtaUpdateModalProps = {
  onRestart: () => void;
  onDismiss: () => void;
};

export function OtaUpdateModal({ onRestart, onDismiss }: OtaUpdateModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onDismiss} style={styles.window}>
      <Text style={styles.title}>{t('otaUpdate.title')}</Text>
      <Text style={styles.message}>{t('otaUpdate.message')}</Text>
      <View style={styles.actions}>
        <Button title={t('otaUpdate.later')} onPress={onDismiss} variant="filled" />
        <Button title={t('otaUpdate.restart')} onPress={onRestart} variant="filled" />
      </View>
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
  message: {
    maxWidth: 420, // dp
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
