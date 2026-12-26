import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { LevelScene, NavButton } from '@/components';

export default function Game() {
  const [attempt, setAttempt] = useState(0);

  return (
    <LevelScene key={attempt} onRestart={() => setAttempt(attempt + 1)}>
      <View style={styles.nav}>
        <NavButton variant="home" />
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
