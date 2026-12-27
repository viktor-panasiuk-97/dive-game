import { useAudioContextLifecycle } from '@engine/audio/hooks';
import { useIsPortraitWindow } from '@engine/hooks/useIsPortraitWindow';
import { useScreenBrightness } from '@engine/hooks/useScreenBrightness';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { RotateDeviceOverlay, ScreenBackground } from '@/components';
import { useSettingsStore } from '@/store';

export default function RootLayout() {
  const brightnessLevel = useSettingsStore((state) => state.brightnessLevel);
  const setBrightnessLevel = useSettingsStore((state) => state.setBrightnessLevel);
  useScreenBrightness(brightnessLevel, setBrightnessLevel);
  useAudioContextLifecycle();
  const isPortrait = useIsPortraitWindow();

  return (
    <>
      <StatusBar hidden />
      <Stack
        screenOptions={{ headerShown: false }}
        screenLayout={({ children }) => <ScreenBackground>{children}</ScreenBackground>}
      />
      {isPortrait && <RotateDeviceOverlay />}
    </>
  );
}
