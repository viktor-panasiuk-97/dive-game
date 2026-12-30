import { StyleSheet, View } from 'react-native';

import { useLoopValue } from '@engine/EngineGameScene/hooks/useLoopValue';
import type { GameLoop } from '@engine/loop/createGameLoop';
import { mutateFillArea } from '@engine/loop/visibleRange';

import { DivePointer } from '@/components/DivePointer';
import { UnloadPopups } from '@/components/UnloadPopups';
import { WorldAnchor } from '@/components/WorldAnchor';
import { getBargeRect, getBargeTop } from '@/game/draw/barge';
import { isCanvasRectVisible } from '@/game/draw/isCanvasRectVisible';
import type { GameEntities } from '@/game/entities';
import { BargeGauges } from './BargeGauges';

const VIEW_MARGIN = 350; // world px, more than the readouts reach past the boat

type BargeReadoutsProps = {
  loop: GameLoop<GameEntities>;
};

const view = { left: 0, right: 0, bottom: 0, top: 0 };

const selectInView = ({ entities, getLayout }: GameLoop<GameEntities>) => {
  const layout = getLayout();

  if (!layout) return false;

  mutateFillArea(view, entities.camera, layout, 0);

  return isCanvasRectVisible(view, getBargeRect(entities, entities.boat.config.size), VIEW_MARGIN);
};

const getBargePoint = (entities: GameEntities) => {
  const { boat } = entities;
  const barge = getBargeRect(entities, boat.config.size);

  return { x: barge.x + barge.width / 2, y: getBargeTop(entities, boat.config) };
};

/** Gauges and unload popups above the boat, mounted only near the view: off screen they'd still follow the camera and blink. */
export function BargeReadouts({ loop }: BargeReadoutsProps) {
  const isInView = useLoopValue(loop, selectInView);

  if (!isInView) return null;

  return (
    <View style={styles.root}>
      <WorldAnchor loop={loop} getPoint={getBargePoint}>
        <UnloadPopups loop={loop} />
        <DivePointer target="boatGauges" side="left">
          <BargeGauges loop={loop} />
        </DivePointer>
      </WorldAnchor>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'none',
  },
});
