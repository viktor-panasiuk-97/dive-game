import { useTranslation } from 'react-i18next';

import { FRAME_RATES } from '@engine/constants/frameRates';

import { Select } from '@/components/Select';
import { GRAPHICS_QUALITIES } from '@/constants/graphicsQuality';
import { useSettingsStore } from '@/store';

export function CustomGraphicsSettings() {
  const { t } = useTranslation();
  const graphicsQuality = useSettingsStore((state) => state.graphicsQuality);
  const setGraphicsQuality = useSettingsStore((state) => state.setGraphicsQuality);
  const frameRate = useSettingsStore((state) => state.frameRate);
  const setFrameRate = useSettingsStore((state) => state.setFrameRate);
  const qualityOptions = GRAPHICS_QUALITIES.map((value) => ({
    value,
    label: t(`graphicsQualities.${value}`),
  }));
  const frameRateOptions = FRAME_RATES.map((value) => ({
    value,
    label: t('settings.fps', { value }),
  }));

  return (
    <>
      <Select
        label={t('settings.graphicsQuality')}
        options={qualityOptions}
        value={graphicsQuality}
        onChange={setGraphicsQuality}
        hint={t('settings.graphicsQualityHint')}
      />
      <Select
        label={t('settings.frameRate')}
        options={frameRateOptions}
        value={frameRate}
        onChange={setFrameRate}
        hint={t('settings.frameRateHint')}
      />
    </>
  );
}
