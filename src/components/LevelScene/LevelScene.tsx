import { type ReactNode, useCallback, useState } from 'react';

import { EngineGameScene } from '@engine/EngineGameScene/EngineGameScene';
import { useIsPortraitWindow } from '@engine/hooks/useIsPortraitWindow';

import { DiveTargetContext } from '@/components/DivePointer';
import { DiveTutorial } from '@/components/DiveTutorial';
import { GameOverModal } from '@/components/GameOverModal';
import { LeaveModal } from '@/components/LeaveModal';
import { Loader } from '@/components/Loader';
import { MechanicModal } from '@/components/MechanicModal';
import { SPRITE_QUALITY } from '@/constants/graphicsQuality';
import { type LevelId, LEVELS } from '@/constants/levels';
import { GAME_RENDERER } from '@/game/renderer';
import { SYSTEM_SLOTS } from '@/game/systems';
import { useDiveTutorial } from '@/hooks/useDiveTutorial';
import { useDrillVibration } from '@/hooks/useDrillVibration';
import { useFoundCredits } from '@/hooks/useFoundCredits';
import { useGameOver } from '@/hooks/useGameOver';
import { useGameSave } from '@/hooks/useGameSave';
import { useLevelLoop } from '@/hooks/useLevelLoop';
import { useLevelSounds } from '@/hooks/useLevelSounds';
import { useMechanic } from '@/hooks/useMechanic';
import { useSceneLoader } from '@/hooks/useSceneLoader';
import { useSuffocationVibration } from '@/hooks/useSuffocationVibration';
import { useSettingsStore } from '@/store';
import { LevelHud } from './LevelHud';

const NO_VIGNETTE = { uri: '' };

const ignore = () => {};

type LevelSceneProps = {
  levelId: LevelId;
  children: ReactNode;
  onRestart: () => void;
};

export function LevelScene({ levelId, children, onRestart }: LevelSceneProps) {
  const { loop, boat, setDirection, setBoosting, releaseAir, startRadar, placeDynamite, repair } =
    useLevelLoop(levelId);
  useSuffocationVibration(loop);
  useDrillVibration(loop);
  useFoundCredits(loop);
  const [confirmsLeave, setConfirmsLeave] = useState(false);
  const openLeave = useCallback(() => setConfirmsLeave(true), []);
  const isPortrait = useIsPortraitWindow();
  const tutorial = useDiveTutorial(loop);
  const showsCard = !!tutorial.step && !tutorial.isTask;
  const isPaused = confirmsLeave || isPortrait || showsCard;
  const { showsLoader, setReady, fail } = useSceneLoader();
  useLevelSounds(loop, isPaused || showsLoader);
  const frameRate = useSettingsStore((state) => state.frameRate);
  const graphicsQuality = useSettingsStore((state) => state.graphicsQuality);
  const { systems, running, showsGameOver } = useGameOver(loop);
  const { save, endSave } = useGameSave(loop, boat);

  const mechanic = useMechanic();

  const restart = () => {
    save();
    mechanic.request(levelId, onRestart);
  };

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
      <DiveTargetContext value={tutorial.target}>
        <LevelHud
          loop={loop}
          onLeavePress={openLeave}
          onDirectionChange={setDirection}
          onBoostingChange={setBoosting}
          onReleaseAir={releaseAir}
          onRadarPress={startRadar}
          onDynamitePress={placeDynamite}
          onRepair={repair}
        >
          {children}
        </LevelHud>
      </DiveTargetContext>
      {!confirmsLeave && !showsLoader && !showsGameOver && <DiveTutorial tutorial={tutorial} />}
      {confirmsLeave && (
        <LeaveModal
          loop={loop}
          onLeave={endSave}
          onCancel={() => setConfirmsLeave(false)}
          hidden={showsLoader}
          isIntroDone={tutorial.isLast}
        />
      )}
      {mechanic.asks && <MechanicModal mechanic={mechanic} />}
      {showsGameOver && !mechanic.asks && (
        <GameOverModal price={LEVELS[levelId].price} onRestart={restart} hidden={showsLoader} />
      )}
      {showsLoader && <Loader />}
    </EngineGameScene>
  );
}
