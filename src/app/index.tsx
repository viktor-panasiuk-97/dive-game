import { router, useIsFocused } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BackHandler, StyleSheet, Text, View } from 'react-native';

import { Button, Credits, MenuPanel, OtaUpdateModal } from '@/components';
import { useOtaUpdate } from '@/hooks/useOtaUpdate';

export default function Home() {
  const { t } = useTranslation();
  const focused = useIsFocused();
  const otaUpdate = useOtaUpdate();

  return (
    <View style={styles.root}>
      <MenuPanel>
        <Text style={styles.title}>{t('title')}</Text>
        <Button title={t('menu.play')} onPress={() => router.push('/play')} />
        <Button title={t('menu.settings')} onPress={() => router.push('/settings')} />
        <Button title={t('menu.guide')} onPress={() => router.push('/guide')} />
        <Button title={t('menu.about')} onPress={() => router.push('/about')} />
        <Button title={t('menu.exit')} onPress={() => BackHandler.exitApp()} />
      </MenuPanel>
      <View style={styles.credits}>
        <Credits />
      </View>
      {focused && otaUpdate.ready && (
        <OtaUpdateModal onRestart={otaUpdate.restart} onDismiss={otaUpdate.dismiss} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  credits: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
  },
  title: {
    fontSize: 32,
    color: '#ffffff',
  },
});
