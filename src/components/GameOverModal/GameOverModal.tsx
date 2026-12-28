import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { Button } from '@/components/Button';
import { useProfileStore } from '@/store';

type GameOverModalProps = {
  /** Credits a new dive costs, 0 if it's free. */
  price: number;
  onRestart: () => void;
};

export function GameOverModal({ price, onRestart }: GameOverModalProps) {
  const { t } = useTranslation();
  const affordable = useProfileStore((state) => state.credits >= price);

  return (
    <View style={styles.backdrop}>
      <View style={styles.window}>
        <Text style={styles.title}>{t('gameOver.title')}</Text>
        {price > 0 ? (
          <Button
            title={t('gameOver.paidRestart', { price })}
            icon={coin}
            accessibilityLabel={t('gameOver.paidRestartLabel', { price })}
            onPress={onRestart}
            disabled={!affordable}
            changesCredits
          />
        ) : (
          <Button title={t('gameOver.restart')} onPress={onRestart} />
        )}
        <Button title={t('hud.leave')} onPress={() => router.dismissTo('/play')} />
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
