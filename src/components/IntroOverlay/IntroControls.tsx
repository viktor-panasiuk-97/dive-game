import { useTranslation } from 'react-i18next';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { useUiWindowDimensions } from '@engine/ui/useUiScale';

import { useClickSound } from '@/hooks/useClickSound';
import { usePulse } from '@/hooks/usePulse';

const MAX_SIDE_WIDTH = 220; // dp
const BOTTOM_WIDTH = 440; // dp
const MENU_BUTTON_WIDTH = 280; // dp
const EDGE_GAP = 8; // dp

type IntroControlsProps = {
  message: string;
  /** `side` is right of the menu, `bottom` is for the screens with no room there. */
  placement: 'side' | 'bottom';
  isLast: boolean;
  canSkip: boolean;
  onNext: () => void;
  onSkip: () => void;
};

/** Covers the menu, so a tap outside the card goes to the next step. */
export function IntroControls({
  message,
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

  return (
    <View style={StyleSheet.absoluteFill}>
      <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={onNext} />
      <View style={[styles.slot, styles[placement]]}>
        <Animated.View
          renderToHardwareTextureAndroid
          style={[
            styles.card,
            { width: placement === 'side' ? sideWidth : BOTTOM_WIDTH, transform: [{ scale }] },
          ]}
        >
          <View style={styles.row}>
            <Text style={styles.message} accessibilityLiveRegion="polite">
              {message}
            </Text>
            <Button title={t(isLast ? 'intro.done' : 'intro.next')} onPress={onNext} size="small" />
          </View>
          {canSkip && (
            <Pressable accessibilityRole="link" hitSlop={12} onPress={withClickSound(onSkip)}>
              <Text style={styles.skip}>{t('intro.skip')}</Text>
            </Pressable>
          )}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  card: {
    gap: 6, // dp
    padding: 8, // dp
    backgroundColor: 'rgba(11, 34, 57, 0.9)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12, // dp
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
