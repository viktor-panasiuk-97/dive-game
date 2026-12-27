import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { GameLoop } from '@engine/loop/createGameLoop';

import type { GameEntities } from '@/game/entities';
import { BurrIndicator } from './BurrIndicator';
import { RadarIndicator } from './RadarIndicator';

const COLUMN_WIDTH = 66; // dp, as the health icon

type ModuleIconsProps = {
  loop: GameLoop<GameEntities>;
};

export const ModuleIcons = memo(function ModuleIcons({ loop }: ModuleIconsProps) {
  return (
    <View style={styles.column}>
      <BurrIndicator loop={loop} />
      <RadarIndicator loop={loop} />
    </View>
  );
});

const styles = StyleSheet.create({
  column: {
    width: COLUMN_WIDTH,
    alignItems: 'center',
    gap: 4, // dp
  },
});
