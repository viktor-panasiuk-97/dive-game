import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Credits, NavButton, OwnedBoats, OwnedSubmarines, Tabs, TrunkLoader } from '@/components';
import { useIntroTab } from '@/hooks/useIntroTab';

const INVENTORY_TABS = ['submarines', 'boats', 'items'] as const;

export default function Inventory() {
  const { t } = useTranslation();
  const [tab, setTab] = useIntroTab<(typeof INVENTORY_TABS)[number]>('/inventory', 'submarines');
  const options = INVENTORY_TABS.map((value) => ({ value, label: t(`shop.tabs.${value}`) }));

  return (
    <View style={styles.root}>
      <Tabs options={options} value={tab} onChange={setTab} introPath="/inventory" />
      {tab === 'items' ? (
        <TrunkLoader />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          {tab === 'submarines' && <OwnedSubmarines />}
          {tab === 'boats' && <OwnedBoats />}
        </ScrollView>
      )}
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
