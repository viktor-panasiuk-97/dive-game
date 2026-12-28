import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import { PriceTag } from '@/components/PriceTag';

type ContinueDiveModalProps = {
  cargoValue: number; // credits
  onContinue: () => void;
  onDiscard: () => void;
  onCancel: () => void;
};

export function ContinueDiveModal({
  cargoValue,
  onContinue,
  onDiscard,
  onCancel,
}: ContinueDiveModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onCancel} style={styles.window}>
      <Text style={styles.title}>{t('continueDive.title')}</Text>
      <PriceTag
        text={t('continueDive.cargo', { value: cargoValue })}
        accessibilityLabel={t('continueDive.cargoLabel', { value: cargoValue })}
        textStyle={styles.message}
      />
      <Text style={styles.message}>{t('continueDive.message')}</Text>
      <View style={styles.actions}>
        <Button title={t('continueDive.discard')} onPress={onDiscard} variant="filled" />
        <Button title={t('continueDive.confirm')} onPress={onContinue} variant="filled" />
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
    fontWeight: 'normal',
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
