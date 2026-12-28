import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { VolumeControl } from '@/components/VolumeControl';
import { useSettingsStore } from '@/store';

export function SoundSettings() {
  const { t } = useTranslation();
  const musicLevel = useSettingsStore((state) => state.musicLevel);
  const setMusicLevel = useSettingsStore((state) => state.setMusicLevel);
  const soundsLevel = useSettingsStore((state) => state.soundsLevel);
  const setSoundsLevel = useSettingsStore((state) => state.setSoundsLevel);

  return (
    <View style={styles.section}>
      <VolumeControl label={t('settings.music')} value={musicLevel} onChange={setMusicLevel} />
      <VolumeControl label={t('settings.sounds')} value={soundsLevel} onChange={setSoundsLevel} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    alignItems: 'center',
    gap: 16, // dp
  },
});
