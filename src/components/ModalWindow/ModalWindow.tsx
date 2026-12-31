import type { ReactNode } from 'react';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { useModalPortal } from '@engine/ui/ModalHost';
import { UiScaleView } from '@engine/ui/UiScaleView';

import { Card } from '@/components/Card';

type ModalWindowProps = {
  children: ReactNode;
  /** Called on the Android back button. */
  onBack: () => void;
  style?: StyleProp<ViewStyle>;
  /** Invisible and untouchable, the back button still calls `onBack`. */
  hidden?: boolean;
};

/** A window over a dimmed backdrop that covers the whole app. */
export function ModalWindow({ children, onBack, style, hidden }: ModalWindowProps) {
  return useModalPortal(
    <View
      style={[StyleSheet.absoluteFill, hidden && styles.hidden]}
      importantForAccessibility={hidden ? 'no-hide-descendants' : 'auto'}
    >
      <UiScaleView>
        <View style={styles.backdrop}>
          <Card style={[styles.window, style]} solid>
            {children}
          </Card>
        </View>
      </UiScaleView>
    </View>,
    onBack,
  );
}

const styles = StyleSheet.create({
  hidden: {
    opacity: 0,
    pointerEvents: 'none',
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  window: {
    alignItems: 'center',
  },
});
