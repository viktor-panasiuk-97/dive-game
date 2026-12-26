import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { BackHandler, StyleSheet, Text, View } from 'react-native';

import { Button, MenuPanel } from '@/components';

export default function Home() {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <MenuPanel>
        <Text style={styles.title}>{t('title')}</Text>
        <Button title={t('menu.play')} onPress={() => router.push('/play')} />
        <Button title={t('menu.settings')} onPress={() => router.push('/settings')} />
        <Button title={t('menu.about')} onPress={() => router.push('/about')} />
        <Button title={t('menu.exit')} onPress={() => BackHandler.exitApp()} />
      </MenuPanel>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    color: '#ffffff',
  },
});
