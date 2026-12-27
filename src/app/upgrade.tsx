import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Credits, NavButton, SubmarinePreview, UpgradeList } from '@/components';
import type { Submarine } from '@/constants/submarines';

export default function Upgrade() {
  const { submarine } = useLocalSearchParams<{ submarine: Submarine }>();

  return (
    <View style={styles.root}>
      <SubmarinePreview submarine={submarine} />
      <UpgradeList submarine={submarine} />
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32, // dp
    paddingTop: 16, // dp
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
