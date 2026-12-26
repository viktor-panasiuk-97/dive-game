import { useAudioContextLifecycle } from '@engine/audio/hooks';
import { useScreenBrightness } from '@engine/hooks/useScreenBrightness';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ScreenBackground } from '@/components';
import { useSettingsStore } from '@/store';

export default function RootLayout() {
  const brightnessLevel = useSettingsStore((state) => state.brightnessLevel);
  const setBrightnessLevel = useSettingsStore((state) => state.setBrightnessLevel);
  useScreenBrightness(brightnessLevel, setBrightnessLevel);
  useAudioContextLifecycle();

  return (
    <>
      <StatusBar hidden />
      <Stack
        screenOptions={{ headerShown: false }}
        screenLayout={({ children }) => <ScreenBackground>{children}</ScreenBackground>}
      />
    </>
  );
}
