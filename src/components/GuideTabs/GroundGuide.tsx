import groundTypes from '@assets/ground_types.json';
import { useTranslation } from 'react-i18next';

import type { SpriteSheet } from '@engine/ui/Sprite/Sprite';

import { SPRITE_SOURCES } from '@/game/spriteSources';
import { FULL_GROUND_TILE, getGroundSheet } from '@/utils/getGroundSheet';
import type { GroundType } from '@/utils/getGroundType';
import { GuideEntry } from './GuideEntry';
import { GuideList } from './GuideList';

const TILE_SIZE = 200; // sheet px
const CHEST_SIZE = 100; // sheet px
const OIL_SHEET_SIZE = 800; // sheet px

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

const OIL_SHEET: SpriteSheet = {
  source: SPRITE_SOURCES.tilesOilSheet.source,
  width: OIL_SHEET_SIZE,
  height: OIL_SHEET_SIZE,
  cellWidth: TILE_SIZE,
  cellHeight: TILE_SIZE,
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
      <GuideEntry
        icon={{ sheet: OIL_SHEET, column: FULL_GROUND_TILE, row: FULL_GROUND_TILE }}
        name={t('guide.oil.name')}
        description={t('guide.oil.description')}
        stats={[t('guide.oil.stat')]}
      />
    </GuideList>
  );
}
