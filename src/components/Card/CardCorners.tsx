import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

const CORNERS = [
  { corner: 'topLeft', direction: -1 },
  { corner: 'bottomRight', direction: 1 },
] as const;
const CORNER_THICKNESS = 1; // dp
const CORNER_LINES = [
  { width: '5.25%', offset: -CORNER_THICKNESS, color: 'rgba(11, 46, 79, 0.7)' }, // width: of the card width, offset: dp
  { width: '7.875%', offset: 0, color: '#ffffff' }, // width: of the card width, offset: dp
] as const;
const SHIFT_RATIO = 0.005; // of the card width
const SHIFT_DURATION = 900; // ms

export function CardCorners() {
  const [progress] = useState(() => new Animated.Value(0));
  const [cardWidth, setCardWidth] = useState(0); // dp

  useEffect(() => {
    const move = (toValue: number) =>
      Animated.timing(progress, { toValue, duration: SHIFT_DURATION, useNativeDriver: true });
    const loop = Animated.loop(Animated.sequence([move(1), move(0)]));
    loop.start();
    return () => loop.stop();
  }, [progress]);

  return (
    <View
      style={StyleSheet.absoluteFill}
      onLayout={({ nativeEvent }) => setCardWidth(nativeEvent.layout.width)}
      pointerEvents="none"
    >
      {CORNERS.map(({ corner, direction }) => {
        const away = Animated.multiply(progress, direction * cardWidth * SHIFT_RATIO);
        return CORNER_LINES.map(({ width, offset, color }) => (
          <Animated.View
            key={`${corner}-${width}`}
            style={[
              styles.corner,
              styles[corner],
              { width, margin: offset, borderColor: color },
              { transform: [{ translateX: away }, { translateY: away }] },
            ]}
          />
        ));
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: 'absolute',
    aspectRatio: 1,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
  },
});
