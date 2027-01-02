import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { RepairItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { BurrIndicator } from './BurrIndicator';
import { RadarIndicator } from './RadarIndicator';
import { ShieldIcon } from './ShieldIcon';

type ModuleIconsProps = {
  loop: GameLoop<GameEntities>;
  onRepair: (item: RepairItem) => void;
};

export const ModuleIcons = memo(function ModuleIcons({ loop, onRepair }: ModuleIconsProps) {
  return (
    <View style={styles.row}>
      <ShieldIcon loop={loop} />
      <BurrIndicator loop={loop} onRepair={onRepair} />
      <RadarIndicator loop={loop} onRepair={onRepair} />
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: -1, // dp, the icon boxes already leave room around their circles
  },
});
