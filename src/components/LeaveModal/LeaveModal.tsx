import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import type { GameEntities } from '@/game/entities';
import { useLeaveDive } from '@/hooks/useLeaveDive';
import { CargoList } from './CargoList';

type LeaveModalProps = {
  loop: GameLoop<GameEntities>;
  onCancel: () => void;
  onLeave: () => void;
  hidden: boolean;
  isIntroDone: boolean;
};

export function LeaveModal({ loop, onCancel, onLeave, hidden, isIntroDone }: LeaveModalProps) {
  const { t } = useTranslation();
  const { rows, totalWeight, totalPrice, isPaid, leave } = useLeaveDive(loop, onLeave, isIntroDone);

  return (
    <ModalWindow onBack={onCancel} style={styles.window} hidden={hidden}>
      <Text style={styles.title}>{t('leaveModal.title')}</Text>
      {isPaid && rows.length > 0 && (
        <>
          <Text style={styles.message}>{t('leaveModal.message')}</Text>
          <CargoList rows={rows} totalWeight={totalWeight} totalPrice={totalPrice} />
        </>
      )}
      {!isPaid && <Text style={styles.message}>{t('leaveModal.noReward')}</Text>}
      <View style={styles.actions}>
        <Button title={t('leaveModal.cancel')} onPress={onCancel} variant="filled" />
        <Button title={t('leaveModal.confirm')} onPress={leave} changesCredits variant="filled" />
      </View>
    </ModalWindow>
  );
}

const styles = StyleSheet.create({
  window: {
    maxHeight: '92%',
    gap: 8, // dp
    padding: 16, // dp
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
