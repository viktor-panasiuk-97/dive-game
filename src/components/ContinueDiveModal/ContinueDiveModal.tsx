import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { useBackPress } from '@/hooks/useBackPress';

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
  useBackPress(onCancel);

  return (
    <View style={styles.backdrop}>
      <View style={styles.window}>
        <Text style={styles.title}>{t('continueDive.title')}</Text>
        <Text style={styles.message}>{t('continueDive.message', { value: cargoValue })}</Text>
        <View style={styles.actions}>
          <Button title={t('continueDive.discard')} onPress={onDiscard} variant="filled" />
          <Button title={t('continueDive.confirm')} onPress={onContinue} variant="filled" />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  window: {
    alignItems: 'center',
    gap: 12, // dp
    padding: 24, // dp
    borderRadius: 12, // dp
    backgroundColor: '#0b2239',
  },
  title: {
    fontSize: 22,
    color: '#ffffff',
  },
  message: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
