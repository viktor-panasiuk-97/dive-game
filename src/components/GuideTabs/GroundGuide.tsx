import groundTypes from '@assets/ground_types.json';
import { useTranslation } from 'react-i18next';

import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { SPRITE_SOURCES } from '@/game/spriteSources';
import { FULL_GROUND_TILE, getGroundSheet } from '@/utils/getGroundSheet';
import type { GroundType } from '@/utils/getGroundTypes';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

const TILE_SIZE = 200; // sheet px
const CHEST_SIZE = 150; // sheet px

const GROUND_TYPE_NAMES = Object.keys(groundTypes.types) as GroundType[];

const ROCK_SHEET: SpriteSheet = {
  source: SPRITE_SOURCES.tilesBlockedRock.source,
  width: TILE_SIZE,
  height: TILE_SIZE,
};

const CHEST_SHEET: SpriteSheet = {
  source: SPRITE_SOURCES.tilesChest.source,
  width: CHEST_SIZE,
  height: CHEST_SIZE,
};

export function GroundGuide() {
  const { t } = useTranslation();

  return (
    <GuideList>
      {GROUND_TYPE_NAMES.map((type) => (
        <GuideEntry
          key={type}
          icon={{ sheet: getGroundSheet(type), column: FULL_GROUND_TILE, row: FULL_GROUND_TILE }}
          name={t(`groundNames.${type}`)}
          description={t(`groundDescriptions.${type}`)}
          stats={[t('guide.hardness', { value: groundTypes.types[type].hardness })]}
        />
      ))}
      <GuideEntry
        icon={{ sheet: ROCK_SHEET }}
        name={t('guide.rock.name')}
        description={t('guide.rock.description')}
        stats={[t('guide.rock.stat')]}
      />
      <GuideEntry
        icon={{ sheet: CHEST_SHEET }}
        name={t('guide.chest.name')}
        description={t('guide.chest.description')}
        stats={[t('guide.chest.stat')]}
      />
    </GuideList>
  );
}
