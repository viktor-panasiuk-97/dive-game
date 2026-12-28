import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { Button } from '@/components/Button';
import type { GameEntities } from '@/game/entities';
import { useBackPress } from '@/hooks/useBackPress';
import { useLeaveDive } from '@/hooks/useLeaveDive';
import { CargoList } from './CargoList';

type LeaveModalProps = {
  loop: GameLoop<GameEntities>;
  onCancel: () => void;
  onLeave: () => void;
};

export function LeaveModal({ loop, onCancel, onLeave }: LeaveModalProps) {
  const { t } = useTranslation();
  const { rows, totalWeight, totalPrice, leave } = useLeaveDive(loop, onLeave);
  useBackPress(onCancel);

  return (
    <View style={styles.backdrop}>
      <View style={styles.window}>
        <Text style={styles.title}>{t('leaveModal.title')}</Text>
        {rows.length > 0 && (
          <>
            <Text style={styles.message}>{t('leaveModal.message')}</Text>
            <CargoList rows={rows} totalWeight={totalWeight} totalPrice={totalPrice} />
          </>
        )}
        <View style={styles.actions}>
          <Button title={t('leaveModal.cancel')} onPress={onCancel} variant="filled" />
          <Button title={t('leaveModal.confirm')} onPress={leave} changesCredits variant="filled" />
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
    maxHeight: '92%',
    alignItems: 'center',
    gap: 8, // dp
    padding: 16, // dp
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
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
