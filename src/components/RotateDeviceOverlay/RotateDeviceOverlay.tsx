import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BackHandler, Modal, StyleSheet, Text, View } from 'react-native';

/** Full-screen notice shown while the window is portrait (Android 16+ large screens, split-screen). */
function goBack() {
  if (router.canGoBack()) router.back();
  else BackHandler.exitApp();
}

export function RotateDeviceOverlay() {
  const { t } = useTranslation();

  return (
    <Modal
      visible
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={goBack}
    >
      <View style={styles.root}>
        <Text style={styles.message}>{t('rotateDevice.message')}</Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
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
