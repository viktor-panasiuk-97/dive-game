import { useAudioContextLifecycle } from '@engine/audio/hooks';
import { useBackgroundMemoryRelease } from '@engine/hooks/useBackgroundMemoryRelease';
import { useIsPortraitWindow } from '@engine/hooks/useIsPortraitWindow';
import { useScreenBrightness } from '@engine/hooks/useScreenBrightness';
import { ModalHost } from '@engine/ui/ModalHost';
import { UiScaleView } from '@engine/ui/UiScaleView';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { RotateDeviceOverlay, ScreenBackground } from '@/components';
import { useSettingsStore } from '@/store';

const MEMORY_RELEASE_DELAY = 30_000; // ms, so a short switch to another app doesn't reload the scene

export default function RootLayout() {
  const brightnessLevel = useSettingsStore((state) => state.brightnessLevel);
  const setBrightnessLevel = useSettingsStore((state) => state.setBrightnessLevel);
  useScreenBrightness(brightnessLevel, setBrightnessLevel);
  useAudioContextLifecycle();
  useBackgroundMemoryRelease(MEMORY_RELEASE_DELAY);
  const isPortrait = useIsPortraitWindow();

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar hidden />
      <ModalHost>
        <Stack
          screenOptions={{ headerShown: false }}
          screenLayout={({ children, route }) => (
            <ScreenBackground>
              {/* The game scales only its HUD, so the world keeps the screen resolution. */}
              {route.name === 'game' ? children : <UiScaleView>{children}</UiScaleView>}
            </ScreenBackground>
          )}
        />
      </ModalHost>
      {isPortrait && <RotateDeviceOverlay />}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
