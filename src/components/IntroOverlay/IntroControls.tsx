import { useTranslation } from 'react-i18next';
import {
  Animated,
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { useUiWindowDimensions } from '@engine/ui/useUiScale';

import { useClickSound } from '@/hooks/useClickSound';
import { usePulse } from '@/hooks/usePulse';

const MAX_SIDE_WIDTH = 220; // dp
const BOTTOM_WIDTH = 440; // dp
const CORNER_CONTROLS_WIDTH = 195; // dp, the pad and the dive buttons
const MENU_BUTTON_WIDTH = 280; // dp
const EDGE_GAP = 8; // dp
const PORTRAIT_HEIGHT = 80; // dp
const CARD_PADDING = 8; // dp
const PORTRAIT_OVERLAP = CARD_PADDING; // dp, any more would cover the button

type IntroControlsProps = {
  message: string;
  /** Who says the message. */
  portrait?: ImageSourcePropType;
  /**
   * `side` is right of the menu, `bottom` is for the screens with no room there, `dive` is at the
   * bottom between the dive controls.
   */
  placement: 'side' | 'bottom' | 'dive';
  isLast: boolean;
  canSkip: boolean;
  /** Without it the card has no button and touches outside pass through. */
  onNext?: () => void;
  onSkip: () => void;
};

/** With `onNext` covers the screen, so a tap outside the card goes to the next step. */
export function IntroControls({
  message,
  portrait,
  placement,
  isLast,
  canSkip,
  onNext,
  onSkip,
}: IntroControlsProps) {
  const { t } = useTranslation();
  const withClickSound = useClickSound();
  const scale = usePulse(1.006);
  const { width } = useUiWindowDimensions();
  const sideWidth = Math.min(MAX_SIDE_WIDTH, (width - MENU_BUTTON_WIDTH) / 2 - 2 * EDGE_GAP);
  const diveWidth = Math.min(BOTTOM_WIDTH, width - 2 * CORNER_CONTROLS_WIDTH);
  const cardWidths = { side: sideWidth, bottom: BOTTOM_WIDTH, dive: diveWidth };

  return (
    <View style={styles.root}>
      {onNext && <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={onNext} />}
      <View style={[styles.slot, styles[placement === 'dive' ? 'bottom' : placement]]}>
        <Animated.View
          renderToHardwareTextureAndroid
          style={[
            styles.frame,
            portrait ? styles.portraitSpace : null,
            { width: cardWidths[placement], transform: [{ scale }] },
          ]}
        >
          <View style={styles.card}>
            <View style={[styles.row, portrait ? styles.portraitRow : null]}>
              <Text style={styles.message} accessibilityLiveRegion="polite">
                {message}
              </Text>
              {onNext && (
                <Button
                  title={t(isLast ? 'intro.done' : 'intro.next')}
                  onPress={onNext}
                  size={portrait ? 'thin' : 'small'}
                />
              )}
            </View>
            {canSkip && (
              <Pressable accessibilityRole="link" hitSlop={12} onPress={withClickSound(onSkip)}>
                <Text style={styles.skip}>{t('intro.skip')}</Text>
              </Pressable>
            )}
          </View>
          {portrait ? <Image source={portrait} style={styles.portrait} fadeDuration={0} /> : null}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    pointerEvents: 'box-none',
  },
  slot: {
    position: 'absolute',
    pointerEvents: 'box-none',
  },
  side: {
    top: 0,
    bottom: 0,
    right: EDGE_GAP,
    justifyContent: 'center',
  },
  bottom: {
    left: 0,
    right: 0,
    bottom: EDGE_GAP,
    alignItems: 'center',
  },
  frame: {
    pointerEvents: 'box-none',
  },
  // Keeps the portrait inside the frame: the hardware texture clips anything outside it.
  portraitSpace: {
    paddingTop: PORTRAIT_HEIGHT - PORTRAIT_OVERLAP,
  },
  card: {
    gap: 6, // dp
    padding: CARD_PADDING,
    backgroundColor: 'rgba(11, 34, 57, 0.9)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // dp
  },
  // Room for the touch area of the thin button.
  portraitRow: {
    minHeight: 48, // dp
  },
  portrait: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 60, // dp
    height: PORTRAIT_HEIGHT,
    pointerEvents: 'none',
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: '#ffffff',
  },
  skip: {
    alignSelf: 'flex-start',
    fontSize: 13,
    color: '#ffffff',
    textDecorationLine: 'underline',
  },
});
