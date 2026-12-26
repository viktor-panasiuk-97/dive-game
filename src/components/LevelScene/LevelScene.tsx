import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { EngineGameScene } from '@engine/EngineGameScene/EngineGameScene';
import type { SystemSlots } from '@engine/loop/types';

import { DirectionPad } from '@/components/DirectionPad';
import { DrillButton } from '@/components/DrillButton';
import { ProgressBar } from '@/components/ProgressBar';
import { SpeedUpButton } from '@/components/SpeedUpButton';
import type { GameEntities } from '@/game/entities';
import { GAME_RENDERER } from '@/game/renderer';
import { SYSTEMS } from '@/game/systems';
import { useLevelLoop } from '@/hooks/useLevelLoop';
import { useLevelSounds } from '@/hooks/useLevelSounds';

const SLOTS: SystemSlots<GameEntities> = new Map();
const QUALITY = { scale: 1, lowCopies: false };
const NO_VIGNETTE = { uri: '' };

const ignore = () => {};
const warnLoadError = (error?: unknown) => console.warn('[LevelScene] load failed', error);

type LevelSceneProps = {
  children: ReactNode;
};

export function LevelScene({ children }: LevelSceneProps) {
  const { loop, setDirection, setDrilling } = useLevelLoop();
  useLevelSounds(loop);

  return (
    <EngineGameScene
      loop={loop}
      systems={SYSTEMS}
      slots={SLOTS}
      running
      frameRate="60"
      renderer={GAME_RENDERER}
      quality={QUALITY}
      loadAttempt={0}
      cutscene={false}
      vignette={NO_VIGNETTE}
      onLoaded={ignore}
      onLoadError={warnLoadError}
      onReadyChange={ignore}
    >
      {children}
      <View style={styles.bars}>
        <ProgressBar variant="gasoline" progress={1} />
        <ProgressBar variant="air" progress={1} />
        <ProgressBar variant="capacity" progress={0} />
      </View>
      <View style={styles.pad}>
        <DirectionPad onDirectionChange={setDirection} />
      </View>
      <View style={styles.actions}>
        <SpeedUpButton />
        <DrillButton onPressedChange={setDrilling} />
      </View>
    </EngineGameScene>
  );
}

const styles = StyleSheet.create({
  bars: {
    position: 'absolute',
    top: 16, // dp
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 12, // dp
  },
  pad: {
    position: 'absolute',
    bottom: 24, // dp
    left: 24, // dp
  },
  actions: {
    position: 'absolute',
    bottom: 46, // dp
    right: 24, // dp
    alignItems: 'flex-end',
    gap: 8, // dp
  },
});
