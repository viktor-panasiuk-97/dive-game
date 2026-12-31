import { memo, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

import { FpsMonitor } from '@engine/EngineGameScene/components/FpsMonitor';
import { HandlersProfiler } from '@engine/EngineGameScene/components/HandlersProfiler';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { UiScaleView } from '@engine/ui/UiScaleView';

import { AirBar } from '@/components/AirBar';
import { BargeHud } from '@/components/BargeHud';
import { BurrOverheatWarning } from '@/components/BurrOverheatWarning';
import { CapacityBar } from '@/components/CapacityBar';
import { DepthMeter } from '@/components/DepthMeter';
import { type Direction, DirectionPad } from '@/components/DirectionPad';
import { DivePointer } from '@/components/DivePointer';
import { DynamiteButton } from '@/components/DynamiteButton';
import { GasolineBar } from '@/components/GasolineBar';
import { HealthIcon } from '@/components/HealthIcon';
import { ModuleIcons } from '@/components/ModuleIcons';
import { OilWarning } from '@/components/OilWarning';
import { OverloadWarning } from '@/components/OverloadWarning';
import { PickupPopups } from '@/components/PickupPopups';
import { ROW_MAX_WIDTH } from '@/components/ProgressBar';
import { RadarButton } from '@/components/RadarButton';
import { SpeedUpButton } from '@/components/SpeedUpButton';
import { TrunkFullNotice } from '@/components/TrunkFullNotice';
import type { RepairItem } from '@/constants/shopItems';
import type { GameEntities } from '@/game/entities';
import { useSettingsStore } from '@/store';

const BARS_SIDE_INSET = 98; // dp
const FPS_MONITOR_TOP = 88; // dp
const FPS_MONITOR_RIGHT = 24; // dp
const PROFILER_TOP = 88; // dp
const PROFILER_LEFT = 24; // dp

type LevelHudProps = {
  loop: GameLoop<GameEntities>;
  children: ReactNode;
  onLeavePress: () => void;
  onDirectionChange: (direction: Direction) => void;
  onBoostingChange: (boosting: boolean) => void;
  onReleaseAir: () => void;
  onRadarPress: () => void;
  onDynamitePress: () => void;
  onRepair: (item: RepairItem) => void;
};

/** Keep the props stable: the scene re-renders on pause, load and game over, the HUD shouldn't. */
export const LevelHud = memo(function LevelHud({
  loop,
  children,
  onLeavePress,
  onDirectionChange,
  onBoostingChange,
  onReleaseAir,
  onRadarPress,
  onDynamitePress,
  onRepair,
}: LevelHudProps) {
  const { t } = useTranslation();
  const fpsMonitor = useSettingsStore((state) => state.fpsMonitor);

  return (
    <UiScaleView pointerEvents="box-none">
      {children}
      <BargeHud loop={loop} onLeavePress={onLeavePress} />
      <PickupPopups loop={loop} />
      <View style={styles.bars}>
        <DivePointer target="gasoline" side="bottom" style={styles.bar}>
          <GasolineBar loop={loop} />
        </DivePointer>
        <DivePointer target="air" side="bottom" style={styles.bar}>
          <AirBar loop={loop} />
        </DivePointer>
        <DivePointer target="capacity" side="bottom" style={styles.bar}>
          <CapacityBar loop={loop} />
        </DivePointer>
      </View>
      <View style={styles.notices}>
        <OverloadWarning loop={loop} />
        <OilWarning loop={loop} />
        <BurrOverheatWarning loop={loop} />
        <TrunkFullNotice loop={loop} />
      </View>
      <View style={styles.health}>
        <View style={styles.healthRow}>
          <DivePointer target="depth" side="left">
            <DepthMeter loop={loop} />
          </DivePointer>
          <DivePointer target="health" side="left">
            <HealthIcon loop={loop} />
          </DivePointer>
        </View>
        <DivePointer target="modules" side="left">
          <ModuleIcons loop={loop} onRepair={onRepair} />
        </DivePointer>
      </View>
      <View style={styles.pad}>
        <DivePointer target="pad" side="top">
          <DirectionPad onDirectionChange={onDirectionChange} />
        </DivePointer>
      </View>
      <View style={styles.actions}>
        <View style={styles.tools}>
          <DynamiteButton loop={loop} onPress={onDynamitePress} />
          <DivePointer target="radar" side="left">
            <RadarButton onPress={onRadarPress} />
          </DivePointer>
        </View>
        <DivePointer target="speed" side="left" style={styles.speedUp}>
          <SpeedUpButton
            loop={loop}
            onPressedChange={onBoostingChange}
            onReleaseAir={onReleaseAir}
          />
        </DivePointer>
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
  );
});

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
  bar: {
    flex: 1,
    maxWidth: ROW_MAX_WIDTH,
    flexDirection: 'row',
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
  tools: {
    flexDirection: 'row',
    gap: 12, // dp
  },
  speedUp: {
    marginRight: 16, // dp
  },
  actions: {
    position: 'absolute',
    bottom: 38, // dp
    right: 24, // dp
    alignItems: 'flex-end',
    gap: 8, // dp
  },
});
