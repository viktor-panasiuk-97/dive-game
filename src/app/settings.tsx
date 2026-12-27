import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Checkbox, GraphicsSettings, LanguageSelect, NavButton, VolumeControl } from '@/components';
import { useSettingsStore } from '@/store';

export default function Settings() {
  const { t } = useTranslation();
  const musicLevel = useSettingsStore((state) => state.musicLevel);
  const setMusicLevel = useSettingsStore((state) => state.setMusicLevel);
  const soundsLevel = useSettingsStore((state) => state.soundsLevel);
  const setSoundsLevel = useSettingsStore((state) => state.setSoundsLevel);
  const drillVibration = useSettingsStore((state) => state.drillVibration);
  const setDrillVibration = useSettingsStore((state) => state.setDrillVibration);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{t('settings.title')}</Text>
        <LanguageSelect />
        <VolumeControl label={t('settings.music')} value={musicLevel} onChange={setMusicLevel} />
        <VolumeControl label={t('settings.sounds')} value={soundsLevel} onChange={setSoundsLevel} />
        <Checkbox
          label={t('settings.drillVibration')}
          checked={drillVibration}
          onChange={setDrillVibration}
        />
        <GraphicsSettings />
      </ScrollView>
      <View style={styles.nav}>
        <NavButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16, // dp
    paddingVertical: 16, // dp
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
