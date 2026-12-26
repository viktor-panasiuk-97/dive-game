import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { NavButton, VolumeControl } from '@/components';
import { useSettingsStore } from '@/store';

export default function Settings() {
  const { t } = useTranslation();
  const musicLevel = useSettingsStore((state) => state.musicLevel);
  const setMusicLevel = useSettingsStore((state) => state.setMusicLevel);
  const soundsLevel = useSettingsStore((state) => state.soundsLevel);
  const setSoundsLevel = useSettingsStore((state) => state.setSoundsLevel);

  return (
    <View style={styles.root}>
      <View style={styles.nav}>
        <NavButton />
      </View>
      <Text style={styles.title}>{t('settings.title')}</Text>
      <VolumeControl label={t('settings.music')} value={musicLevel} onChange={setMusicLevel} />
      <VolumeControl label={t('settings.sounds')} value={soundsLevel} onChange={setSoundsLevel} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16, // dp
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
  title: {
    fontSize: 32,
  },
});
