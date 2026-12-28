import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  GeneralSettings,
  GraphicsSettings,
  MenuPanel,
  NavButton,
  SoundSettings,
  Tabs,
} from '@/components';

const SETTINGS_TABS = ['general', 'sounds', 'graphics'] as const;

export default function Settings() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<(typeof SETTINGS_TABS)[number]>('general');
  const options = SETTINGS_TABS.map((value) => ({ value, label: t(`settings.tabs.${value}`) }));

  return (
    <View style={styles.root}>
      <Tabs options={options} value={tab} onChange={setTab} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <MenuPanel>
          <Text style={styles.title}>{t('settings.title')}</Text>
          {tab === 'general' && <GeneralSettings />}
          {tab === 'sounds' && <SoundSettings />}
          {tab === 'graphics' && <GraphicsSettings />}
        </MenuPanel>
      </ScrollView>
      <View style={styles.nav}>
        <NavButton />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    gap: 16, // dp
    paddingTop: 16, // dp
  },
  scroll: {
    alignSelf: 'stretch',
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 16, // dp
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
  title: {
    fontSize: 32,
    color: '#ffffff',
  },
});
