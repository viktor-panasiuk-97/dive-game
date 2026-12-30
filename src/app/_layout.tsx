import { useAudioContextLifecycle } from '@engine/audio/hooks';
import { useBackgroundMemoryRelease } from '@engine/hooks/useBackgroundMemoryRelease';
import { useIsPortraitWindow } from '@engine/hooks/useIsPortraitWindow';
import { useScreenBrightness } from '@engine/hooks/useScreenBrightness';
import { ModalHost } from '@engine/ui/ModalHost';
import { UiScaleView } from '@engine/ui/UiScaleView';
import * as Sentry from '@sentry/react-native';
import { Stack, useNavigationContainerRef } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { IntroOverlay, RotateDeviceOverlay, ScreenBackground } from '@/components';
import { useIntroTour } from '@/hooks/useIntroTour';
import { navigationIntegration } from '@/sentry';
import { useSettingsStore } from '@/store';

const MEMORY_RELEASE_DELAY = 30_000; // ms, so a short switch to another app doesn't reload the scene

function RootLayout() {
  const navigationRef = useNavigationContainerRef();
  const brightnessLevel = useSettingsStore((state) => state.brightnessLevel);
  const setBrightnessLevel = useSettingsStore((state) => state.setBrightnessLevel);
  useScreenBrightness(brightnessLevel, setBrightnessLevel);
  useAudioContextLifecycle();
  useBackgroundMemoryRelease(MEMORY_RELEASE_DELAY);
  const isPortrait = useIsPortraitWindow();
  const isTourShown = useIntroTour().step !== null;

  useEffect(() => {
    navigationIntegration.registerNavigationContainer(navigationRef);
  }, [navigationRef]);

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar hidden />
      <ModalHost>
        <View
          style={styles.root}
          importantForAccessibility={isTourShown || isPortrait ? 'no-hide-descendants' : 'auto'}
        >
          <Stack
            screenOptions={{ headerShown: false }}
            screenLayout={({ children, route }) => (
              <ScreenBackground>
                {/* The game scales only its HUD, so the world keeps the screen resolution. */}
                {route.name === 'game' ? children : <UiScaleView>{children}</UiScaleView>}
              </ScreenBackground>
            )}
          />
        </View>
        <IntroOverlay />
      </ModalHost>
      {isPortrait && <RotateDeviceOverlay />}
    </GestureHandlerRootView>
  );
}

export default Sentry.wrap(RootLayout);

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
