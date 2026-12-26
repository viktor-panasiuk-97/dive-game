import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { EngineGameScene } from '@engine/EngineGameScene/EngineGameScene';
import { FpsMonitor } from '@engine/EngineGameScene/components/FpsMonitor';
import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import type { SystemSlots } from '@engine/loop/types';

import { AirBar } from '@/components/AirBar';
import { BargeHud } from '@/components/BargeHud';
import { CapacityBar } from '@/components/CapacityBar';
import { DirectionPad } from '@/components/DirectionPad';
import { DrillButton } from '@/components/DrillButton';
import { GameOverModal } from '@/components/GameOverModal';
import { GasolineBar } from '@/components/GasolineBar';
import { HealthIcon } from '@/components/HealthIcon';
import { PickupPopups } from '@/components/PickupPopups';
import { SpeedUpButton } from '@/components/SpeedUpButton';
import { TrunkFullNotice } from '@/components/TrunkFullNotice';
import { SPRITE_QUALITY } from '@/constants/graphicsQuality';
import type { GameEntities } from '@/game/entities';
import { GAME_RENDERER } from '@/game/renderer';
import { SYSTEMS } from '@/game/systems';
import { useLevelLoop } from '@/hooks/useLevelLoop';
import { useLevelSounds } from '@/hooks/useLevelSounds';
import { useSettingsStore } from '@/store';
import { isGameOver } from '@/utils/isGameOver';

const SLOTS: SystemSlots<GameEntities> = new Map();
const NO_VIGNETTE = { uri: '' };
const BARS_SIDE_INSET = 98; // dp
const FPS_MONITOR_TOP = 88; // dp
const FPS_MONITOR_RIGHT = 24; // dp

const ignore = () => {};
const warnLoadError = (error?: unknown) => console.warn('[LevelScene] load failed', error);

const selectGameOver = ({ entities }: GameLoop<GameEntities>) => isGameOver(entities);

type LevelSceneProps = {
  children: ReactNode;
  onRestart: () => void;
};

export function LevelScene({ children, onRestart }: LevelSceneProps) {
  const { loop, setDirection, setDrilling, setBoosting } = useLevelLoop();
  useLevelSounds(loop);
  const frameRate = useSettingsStore((state) => state.frameRate);
  const graphicsQuality = useSettingsStore((state) => state.graphicsQuality);
  const fpsMonitor = useSettingsStore((state) => state.fpsMonitor);
  const gameOver = useLoopValue(loop, selectGameOver);

  return (
    <EngineGameScene
      loop={loop}
      systems={SYSTEMS}
      slots={SLOTS}
      running={!gameOver}
      frameRate={frameRate}
      renderer={GAME_RENDERER}
      quality={SPRITE_QUALITY[graphicsQuality]}
      loadAttempt={0}
      cutscene={false}
      vignette={NO_VIGNETTE}
      onLoaded={ignore}
      onLoadError={warnLoadError}
      onReadyChange={ignore}
    >
      {children}
      <BargeHud loop={loop} />
      <PickupPopups loop={loop} />
      <TrunkFullNotice loop={loop} />
      <View style={styles.bars}>
        <GasolineBar loop={loop} />
        <AirBar loop={loop} />
        <CapacityBar loop={loop} />
      </View>
      <View style={styles.health}>
        <HealthIcon progress={1} />
      </View>
      <View style={styles.pad}>
        <DirectionPad onDirectionChange={setDirection} />
      </View>
      <View style={styles.actions}>
        <SpeedUpButton onPressedChange={setBoosting} />
        <DrillButton onPressedChange={setDrilling} />
      </View>
      {fpsMonitor && <FpsMonitor loop={loop} top={FPS_MONITOR_TOP} right={FPS_MONITOR_RIGHT} />}
      {gameOver && <GameOverModal onRestart={onRestart} />}
    </EngineGameScene>
  );
}

const styles = StyleSheet.create({
  bars: {
    position: 'absolute',
    top: 16, // dp
    left: BARS_SIDE_INSET,
    right: BARS_SIDE_INSET,
    flexDirection: 'row',
    justifyContent: 'center',
    opacity: 0.9,
    gap: 12, // dp
  },
  health: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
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
