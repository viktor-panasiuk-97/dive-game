import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { FittedSprite } from '@engine/ui/Sprite/FittedSprite';

import { type Resource, RESOURCES } from '@/constants/resources';
import { getResourceSheet } from '@/utils/getResourceSheet';
import { ResourceTooltip } from './ResourceTooltip';
import { useTooltipAnchor } from '@/hooks/useTooltipAnchor';

type ResourceButtonProps = {
  resource: Resource;
  size: number; // dp
};

/** A resource icon that shows its tooltip on a tap. */
export function ResourceButton({ resource, size }: ResourceButtonProps) {
  const { t } = useTranslation();
  const { ref, anchor, open, close } = useTooltipAnchor();

  return (
    <View ref={ref} collapsable={false}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t(`resourceNames.${resource}`)}
        hitSlop={2}
        onPress={open}
      >
        <FittedSprite
          icon={{ sheet: getResourceSheet(resource), column: RESOURCES[resource].heapColumn }}
          size={size}
        />
      </Pressable>
      {anchor && <ResourceTooltip resource={resource} anchor={anchor} onClose={close} />}
    </View>
  );
}
