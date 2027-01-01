import { Pressable, StyleSheet, View } from 'react-native';

import { useModalPortal } from '@engine/ui/ModalHost';
import { UiScaleView } from '@engine/ui/UiScaleView';
import { useUiWindowDimensions } from '@engine/ui/useUiScale';

import { ResourceEntry } from '@/components/GuideTabs/ResourceEntry';
import type { Resource } from '@/constants/resources';
import { getTooltipPosition } from '@/utils/getTooltipPosition';
import type { Anchor } from '@/hooks/useTooltipAnchor';

const WIDTH = 260; // dp, of the guide card

type ResourceTooltipProps = {
  resource: Resource;
  anchor: Anchor;
  onClose: () => void;
};

/** The guide card of the resource next to `anchor`; a tap anywhere closes it. */
export function ResourceTooltip({ resource, anchor, onClose }: ResourceTooltipProps) {
  const window = useUiWindowDimensions();

  return useModalPortal(
    <View style={StyleSheet.absoluteFill}>
      <UiScaleView>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
          <View style={[styles.bubble, getTooltipPosition(anchor, window, WIDTH)]}>
            <ResourceEntry resource={resource} solid />
          </View>
        </Pressable>
      </UiScaleView>
    </View>,
    onClose,
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
  },
});
