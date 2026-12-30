import { router } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BackHandler, StyleSheet, Text, View } from 'react-native';

function goBack() {
  if (router.canGoBack()) router.back();
  else BackHandler.exitApp();
}

/** Full-screen notice shown while the window is portrait (Android 16+ large screens, split-screen). */
export function RotateDeviceOverlay() {
  const { t } = useTranslation();

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      goBack();
      return true;
    });
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.root}>
      <Text style={styles.message}>{t('rotateDevice.message')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32, // dp
    backgroundColor: '#0b2239',
  },
  message: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
