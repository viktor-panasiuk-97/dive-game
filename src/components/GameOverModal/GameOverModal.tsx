import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';

type GameOverModalProps = {
  onRestart: () => void;
};

export function GameOverModal({ onRestart }: GameOverModalProps) {
  const { t } = useTranslation();

  return (
    <View style={styles.backdrop}>
      <View style={styles.window}>
        <Text style={styles.title}>{t('gameOver.title')}</Text>
        <Button title={t('gameOver.restart')} onPress={onRestart} />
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
    gap: 16, // dp
    padding: 24, // dp
    borderRadius: 12, // dp
    backgroundColor: '#0b2239',
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
  },
});
