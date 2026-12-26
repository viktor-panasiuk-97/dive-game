import { StyleSheet, View } from 'react-native';

import { LevelScene, NavButton } from '@/components';

export default function Game() {
  return (
    <LevelScene>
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
