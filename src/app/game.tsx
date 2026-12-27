import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { LevelScene, NavButton } from '@/components';
import type { LevelId } from '@/constants/levels';
import { useDiveLevel } from '@/hooks/useDiveLevel';

export default function Game() {
  const { level } = useLocalSearchParams<{ level?: LevelId }>();
  const { levelId, attempt, restart } = useDiveLevel(level);

  return (
    <LevelScene key={attempt} levelId={levelId} onRestart={restart}>
      <View style={styles.nav}>
        <NavButton />
      </View>
    </LevelScene>
  );
}

const styles = StyleSheet.create({
  nav: {
    position: 'absolute',
    top: 16, // dp
    left: 16, // dp
  },
});
