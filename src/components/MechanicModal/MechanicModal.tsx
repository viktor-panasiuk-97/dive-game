import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import coin from '@assets/images/ui/credits.webp';
import { Button } from '@/components/Button';
import { ModalWindow } from '@/components/ModalWindow';
import type { useMechanic } from '@/hooks/useMechanic';

type MechanicModalProps = {
  mechanic: ReturnType<typeof useMechanic>;
};

export function MechanicModal({ mechanic }: MechanicModalProps) {
  const { t } = useTranslation();
  const { condition, price, affordable, divesAfter, repair, skip, cancel } = mechanic;

  return (
    <ModalWindow onBack={cancel} style={styles.window}>
      <Text style={styles.title}>{t('mechanic.title')}</Text>
      <Text style={styles.message}>
        {t('mechanic.condition', { percent: Math.round(condition * 100) })}
      </Text>
      <View style={styles.actions}>
        {divesAfter && (
          <Button title={t('mechanic.skip')} onPress={skip} variant="filled" changesCredits />
        )}
        <Button
          title={t('mechanic.repair', { price })}
          icon={coin}
          accessibilityLabel={t('mechanic.repairLabel', { price })}
          onPress={repair}
          disabled={!affordable}
          changesCredits
          variant="filled"
        />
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
    fontSize: 14,
    color: '#ffffff',
  },
  actions: {
    flexDirection: 'row',
    gap: 16, // dp
  },
});
