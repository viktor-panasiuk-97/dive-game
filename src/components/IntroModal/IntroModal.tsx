import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';

type IntroModalProps = {
  title: string;
  onAccept: () => void;
  onDecline: () => void;
};

export function IntroModal({ title, onAccept, onDecline }: IntroModalProps) {
  const { t } = useTranslation();

  return (
    <ModalWindow onBack={onDecline} style={styles.window}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.actions}>
        <Button title={t('intro.decline')} onPress={onDecline} variant="filled" />
        <Button title={t('intro.accept')} onPress={onAccept} variant="filled" />
      </View>
    </ModalWindow>
  );
}

const styles = StyleSheet.create({
  window: {
    gap: 16, // dp
    padding: 24, // dp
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
