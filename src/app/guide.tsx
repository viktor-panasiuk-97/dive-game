import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import {
  GroundGuide,
  LevelsGuide,
  NavButton,
  ResourcesGuide,
  SubmarineGuide,
  Tabs,
} from '@/components';

const GUIDE_TABS = ['resources', 'ground', 'levels', 'submarine'] as const;

export default function Guide() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<(typeof GUIDE_TABS)[number]>('resources');
  const options = GUIDE_TABS.map((value) => ({ value, label: t(`guide.tabs.${value}`) }));

  return (
    <View style={styles.root}>
      <Tabs options={options} value={tab} onChange={setTab} />
      {tab === 'resources' && <ResourcesGuide />}
      {tab === 'ground' && <GroundGuide />}
      {tab === 'levels' && <LevelsGuide />}
      {tab === 'submarine' && <SubmarineGuide />}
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
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
