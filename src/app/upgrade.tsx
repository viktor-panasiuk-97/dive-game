import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import {
  BoatUpgradeRow,
  Credits,
  NavButton,
  SubmarineDrill,
  SubmarineUpgradeRow,
  UpgradeList,
  UpgradePreview,
} from '@/components';
import { BOAT_MODULES } from '@/constants/boatUpgrades';
import { BOATS, type Boat } from '@/constants/boats';
import { SUBMARINES, type Submarine } from '@/constants/submarines';
import { UPGRADE_MODULES } from '@/constants/upgrades';

const DRILL_SCALE = 1; // dp per sheet px, as the body image is 200 dp high

export default function Upgrade() {
  const { submarine, boat } = useLocalSearchParams<{ submarine?: Submarine; boat?: Boat }>();

  return (
    <View style={styles.root}>
      {submarine && (
        <>
          <UpgradePreview
            name={SUBMARINES[submarine].name}
            sprite={SUBMARINES[submarine].sprite}
            overlay={<SubmarineDrill submarine={submarine} scale={DRILL_SCALE} />}
          />
          <UpgradeList>
            {UPGRADE_MODULES.map((module) => (
              <SubmarineUpgradeRow key={module} submarine={submarine} module={module} />
            ))}
          </UpgradeList>
        </>
      )}
      {boat && (
        <>
          <UpgradePreview name={BOATS[boat].name} sprite={BOATS[boat].sprite} />
          <UpgradeList>
            {BOAT_MODULES.map((module) => (
              <BoatUpgradeRow key={module} boat={boat} module={module} />
            ))}
          </UpgradeList>
        </>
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
