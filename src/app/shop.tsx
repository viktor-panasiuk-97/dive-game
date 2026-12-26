import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';

import { BoatList, Credits, NavButton, SubmarineList, Tabs } from '@/components';

const SHOP_TABS = ['boats', 'submarines'] as const;

export default function Shop() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<(typeof SHOP_TABS)[number]>('boats');
  const options = SHOP_TABS.map((value) => ({ value, label: t(`shop.tabs.${value}`) }));

  return (
    <View style={styles.root}>
      <Tabs options={options} value={tab} onChange={setTab} />
      <ScrollView contentContainerStyle={styles.content}>
        {tab === 'boats' && <BoatList />}
        {tab === 'submarines' && <SubmarineList />}
      </ScrollView>
      <View style={styles.credits}>
        <Credits />
      </View>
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
  content: {
    paddingBottom: 16, // dp
  },
  credits: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
  },
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
