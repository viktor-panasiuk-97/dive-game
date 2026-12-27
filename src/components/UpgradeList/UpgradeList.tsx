import { ScrollView, StyleSheet } from 'react-native';

import { UpgradeRow } from '@/components/UpgradeRow';
import type { Submarine } from '@/constants/submarines';
import { UPGRADE_MODULES } from '@/constants/upgrades';

type UpgradeListProps = {
  submarine: Submarine;
};

export function UpgradeList({ submarine }: UpgradeListProps) {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      {UPGRADE_MODULES.map((module) => (
        <UpgradeRow key={module} submarine={submarine} module={module} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    flexGrow: 0,
    width: 440, // dp
  },
  content: {
    gap: 8, // dp
    paddingBottom: 16, // dp
  },
});
