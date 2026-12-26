import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { Checkbox } from '@/components/Checkbox';
import { Select } from '@/components/Select';
import { VolumeControl } from '@/components/VolumeControl';
import { GRAPHICS_PRESETS } from '@/constants/graphicsPresets';
import { MIN_BRIGHTNESS, useSettingsStore } from '@/store';
import { CustomGraphicsSettings } from './CustomGraphicsSettings';

export function GraphicsSettings() {
  const { t } = useTranslation();
  const brightnessLevel = useSettingsStore((state) => state.brightnessLevel);
  const setBrightnessLevel = useSettingsStore((state) => state.setBrightnessLevel);
  const graphicsPreset = useSettingsStore((state) => state.graphicsPreset);
  const setGraphicsPreset = useSettingsStore((state) => state.setGraphicsPreset);
  const fpsMonitor = useSettingsStore((state) => state.fpsMonitor);
  const setFpsMonitor = useSettingsStore((state) => state.setFpsMonitor);
  const presetOptions = GRAPHICS_PRESETS.map((value) => ({
    value,
    label: t(`graphicsPresets.${value}`),
  }));

  return (
    <View style={styles.section}>
      <VolumeControl
        label={t('settings.brightness')}
        value={brightnessLevel ?? 100}
        min={MIN_BRIGHTNESS}
        onChange={setBrightnessLevel}
      />
      <Select
        label={t('settings.graphicsPreset')}
        options={presetOptions}
        value={graphicsPreset}
        onChange={setGraphicsPreset}
        hint={t('settings.graphicsPresetHint')}
      />
      {graphicsPreset === 'custom' && <CustomGraphicsSettings />}
      <Checkbox checked={fpsMonitor} label={t('settings.fpsMonitor')} onChange={setFpsMonitor} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    alignItems: 'center',
    gap: 16, // dp
  },
});
