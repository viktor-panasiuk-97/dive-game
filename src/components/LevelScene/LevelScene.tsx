import { type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { EngineGameScene } from '@engine/EngineGameScene/EngineGameScene';
import { FpsMonitor } from '@engine/EngineGameScene/components/FpsMonitor';
import { HandlersProfiler } from '@engine/EngineGameScene/components/HandlersProfiler';
import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import { useIsPortraitWindow } from '@engine/hooks/useIsPortraitWindow';
import { UiScaleView } from '@engine/ui/UiScaleView';

import { AirBar } from '@/components/AirBar';
import { BargeHud } from '@/components/BargeHud';
import { BurrOverheatWarning } from '@/components/BurrOverheatWarning';
import { CapacityBar } from '@/components/CapacityBar';
import { DepthMeter } from '@/components/DepthMeter';
import { DirectionPad } from '@/components/DirectionPad';
import { GameOverModal } from '@/components/GameOverModal';
import { GasolineBar } from '@/components/GasolineBar';
import { HealthIcon } from '@/components/HealthIcon';
import { LeaveModal } from '@/components/LeaveModal';
import { Loader } from '@/components/Loader';
import { ModuleIcons } from '@/components/ModuleIcons';
import { OverloadWarning } from '@/components/OverloadWarning';
import { PickupPopups } from '@/components/PickupPopups';
import { RadarButton } from '@/components/RadarButton';
import { SpeedUpButton } from '@/components/SpeedUpButton';
import { TrunkFullNotice } from '@/components/TrunkFullNotice';
import { SPRITE_QUALITY } from '@/constants/graphicsQuality';
import { type LevelId, LEVELS } from '@/constants/levels';
import { GAME_RENDERER } from '@/game/renderer';
import { selectHealthPercent } from '@/game/selectors';
import { SYSTEM_SLOTS } from '@/game/systems';
import { useDrillVibration } from '@/hooks/useDrillVibration';
import { useFoundCredits } from '@/hooks/useFoundCredits';
import { useGameOver } from '@/hooks/useGameOver';
import { useGameSave } from '@/hooks/useGameSave';
import { useLevelLoop } from '@/hooks/useLevelLoop';
import { useLevelSounds } from '@/hooks/useLevelSounds';
import { useSceneLoader } from '@/hooks/useSceneLoader';
import { useSuffocationVibration } from '@/hooks/useSuffocationVibration';
import { useSettingsStore } from '@/store';

const NO_VIGNETTE = { uri: '' };
const BARS_SIDE_INSET = 98; // dp
const FPS_MONITOR_TOP = 88; // dp
const FPS_MONITOR_RIGHT = 24; // dp
const PROFILER_TOP = 88; // dp
const PROFILER_LEFT = 24; // dp

const ignore = () => {};

type LevelSceneProps = {
  levelId: LevelId;
  children: ReactNode;
  onRestart: () => void;
};

export function LevelScene({ levelId, children, onRestart }: LevelSceneProps) {
  const { loop, boat, setDirection, setBoosting, startRadar, repair } = useLevelLoop(levelId);
  useSuffocationVibration(loop);
  useDrillVibration(loop);
  useFoundCredits(loop);
  const [confirmsLeave, setConfirmsLeave] = useState(false);
  const isPortrait = useIsPortraitWindow();
  const isPaused = confirmsLeave || isPortrait;
  const { showsLoader, setReady, fail } = useSceneLoader();
  useLevelSounds(loop, isPaused || showsLoader);
  const frameRate = useSettingsStore((state) => state.frameRate);
  const graphicsQuality = useSettingsStore((state) => state.graphicsQuality);
  const fpsMonitor = useSettingsStore((state) => state.fpsMonitor);
  const { systems, running, showsGameOver } = useGameOver(loop);
  const { save, endSave } = useGameSave(loop, boat);

  const restart = () => {
    save();
    onRestart();
  };
  const healthPercent = useLoopValue(loop, selectHealthPercent);
  const { t } = useTranslation();

  return (
    <EngineGameScene
      loop={loop}
      systems={systems}
      slots={SYSTEM_SLOTS}
      running={running && !isPaused && !showsLoader}
      frameRate={frameRate}
      renderer={GAME_RENDERER}
      quality={SPRITE_QUALITY[graphicsQuality]}
      loadAttempt={0}
      cutscene={false}
      vignette={NO_VIGNETTE}
      onLoaded={ignore}
      onLoadError={fail}
      onReadyChange={setReady}
    >
      <UiScaleView pointerEvents="box-none">
        {children}
        <BargeHud loop={loop} onLeavePress={() => setConfirmsLeave(true)} />
        <PickupPopups loop={loop} />
        <View style={styles.bars}>
          <GasolineBar loop={loop} />
          <AirBar loop={loop} />
          <CapacityBar loop={loop} />
        </View>
        <View style={styles.notices}>
          <OverloadWarning loop={loop} />
          <BurrOverheatWarning loop={loop} />
          <TrunkFullNotice loop={loop} />
        </View>
        <View style={styles.health}>
          <View style={styles.healthRow}>
            <DepthMeter loop={loop} />
            <HealthIcon progress={healthPercent / 100} />
          </View>
          <ModuleIcons loop={loop} onRepair={repair} />
        </View>
        <View style={styles.pad}>
          <DirectionPad onDirectionChange={setDirection} />
        </View>
        <View style={styles.actions}>
          <RadarButton onPress={startRadar} />
          <SpeedUpButton onPressedChange={setBoosting} />
        </View>
        {fpsMonitor && <FpsMonitor loop={loop} top={FPS_MONITOR_TOP} right={FPS_MONITOR_RIGHT} />}
        {loop.profiler && (
          <HandlersProfiler
            profiler={loop.profiler}
            labels={{
              handler: (frames) => t('profiler.handler', { frames }),
              min: t('profiler.min'),
              avg: t('profiler.avg'),
              max: t('profiler.max'),
              total: t('profiler.total'),
            }}
            top={PROFILER_TOP}
            left={PROFILER_LEFT}
          />
        )}
      </UiScaleView>
      {confirmsLeave && (
        <LeaveModal
          loop={loop}
          onLeave={endSave}
          onCancel={() => setConfirmsLeave(false)}
          hidden={showsLoader}
        />
      )}
      {showsGameOver && (
        <GameOverModal price={LEVELS[levelId].price} onRestart={restart} hidden={showsLoader} />
      )}
      {showsLoader && <Loader />}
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
  notices: {
    position: 'absolute',
    top: 52, // dp
    alignSelf: 'center',
    alignItems: 'center',
    gap: 6, // dp
  },
  health: {
    position: 'absolute',
    top: 16, // dp
    right: 24, // dp
    alignItems: 'flex-end',
    gap: 4, // dp
  },
  healthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // dp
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
