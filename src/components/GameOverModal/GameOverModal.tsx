import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import { useProfileStore } from '@/store';

type GameOverModalProps = {
  /** Credits a new dive costs, 0 if it's free. */
  price: number;
  onRestart: () => void;
  hidden: boolean;
};

export function GameOverModal({ price, onRestart, hidden }: GameOverModalProps) {
  const { t } = useTranslation();
  const affordable = useProfileStore((state) => state.credits >= price);

  const goBack = () => (router.canGoBack() ? router.back() : router.dismissTo('/play'));

  return (
    <ModalWindow onBack={goBack} style={styles.window} hidden={hidden}>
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
    </ModalWindow>
  );
}

const styles = StyleSheet.create({
  window: {
    gap: 16, // dp
    padding: 24, // dp
  },
  title: {
    fontSize: 28,
    color: '#ffffff',
  },
});
