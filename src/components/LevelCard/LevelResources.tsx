import { StyleSheet, View } from 'react-native';

import type { LevelId } from '@/constants/levels';
import { getLevelResources } from '@/utils/getLevelResources';
import { ResourceRow, ROW_HEIGHT } from './ResourceRow';

const ROW_GAP = 4; // dp

type LevelResourcesProps = {
  levelId: LevelId;
};

/** Icons of everything that can be mined in the level, grouped by rarity. */
export function LevelResources({ levelId }: LevelResourcesProps) {
  return (
    <View style={styles.root}>
      {getLevelResources(levelId).map(({ rarity, resources }) => (
        <ResourceRow key={rarity} rarity={rarity} resources={resources} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'stretch',
    minHeight: ROW_HEIGHT * 3 + ROW_GAP * 2, // three rows, so the cards line up
    gap: ROW_GAP,
  },
});
