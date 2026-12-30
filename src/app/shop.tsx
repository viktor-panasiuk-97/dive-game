import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';

import { BoatList, Credits, NavButton, ShopItemList, SubmarineList, Tabs } from '@/components';
import { useIntroTab } from '@/hooks/useIntroTab';

const SHOP_TABS = ['boats', 'submarines', 'items'] as const;

export default function Shop() {
  const { t } = useTranslation();
  const [tab, setTab] = useIntroTab<(typeof SHOP_TABS)[number]>('/shop', 'boats');
  const options = SHOP_TABS.map((value) => ({ value, label: t(`shop.tabs.${value}`) }));

  return (
    <View style={styles.root}>
      <Tabs options={options} value={tab} onChange={setTab} introPath="/shop" />
      <KeyboardAvoidingView behavior="padding" style={styles.body}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {tab === 'boats' && <BoatList />}
          {tab === 'submarines' && <SubmarineList />}
          {tab === 'items' && <ShopItemList />}
        </ScrollView>
      </KeyboardAvoidingView>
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
  body: {
    flex: 1,
    alignSelf: 'stretch',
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
