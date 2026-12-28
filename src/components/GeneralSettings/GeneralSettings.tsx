import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Checkbox } from '@/components/Checkbox';
import { LanguageSelect } from '@/components/LanguageSelect';
import { useSettingsStore } from '@/store';

export function GeneralSettings() {
  const { t } = useTranslation();
  const drillVibration = useSettingsStore((state) => state.drillVibration);
  const setDrillVibration = useSettingsStore((state) => state.setDrillVibration);

  return (
    <View style={styles.section}>
      <LanguageSelect />
      <Checkbox
        label={t('settings.drillVibration')}
        checked={drillVibration}
        onChange={setDrillVibration}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    alignItems: 'center',
    gap: 16, // dp
  },
});
