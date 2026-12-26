import { Dimensions } from 'react-native';

import type { SpriteQuality } from '@engine/graphics/types';

import { LOW_SPRITE_SCALE } from '@/game/spriteSources';
import { DEVICE_MEMORY } from './deviceMemory';

export const GRAPHICS_QUALITIES = ['veryLow', 'low', 'medium', 'high'] as const;

export type GraphicsQuality = (typeof GRAPHICS_QUALITIES)[number];

/** How each quality decodes the sprite sheets; stable objects, so the world isn't re-decoded on re-render. */
export const SPRITE_QUALITY: Record<GraphicsQuality, SpriteQuality> = {
  veryLow: { scale: 0.5, lowCopies: true },
  low: { scale: LOW_SPRITE_SCALE, lowCopies: true },
  medium: { scale: 0.8, lowCopies: false },
  high: { scale: 1, lowCopies: false },
};

const LOW_SCREEN_HEIGHT = 720; // physical px
// Reported RAM is below the nominal size: a 4 GB device reports ~3.5–3.7 GiB
const VERY_LOW_MEMORY = 3; // GiB
const LOW_MEMORY = 4.5; // GiB
const MEDIUM_MEMORY = 6.5; // GiB

/** First-launch default from the screen resolution and the device RAM. */
export function getDefaultGraphicsQuality(): GraphicsQuality {
  const { width, height, scale } = Dimensions.get('screen');
  const screenHeight = Math.min(width, height) * scale;
  const memory = DEVICE_MEMORY;

  if (memory !== null && memory < VERY_LOW_MEMORY) return 'veryLow';
  if (screenHeight <= LOW_SCREEN_HEIGHT || (memory !== null && memory < LOW_MEMORY)) return 'low';
  if (memory !== null && memory < MEDIUM_MEMORY) return 'medium';
  return 'high';
}
