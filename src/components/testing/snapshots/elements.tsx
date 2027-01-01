import type { ReactElement } from 'react';

import type { GameLoop } from '@engine/loop/createGameLoop';
import { UiScaleView } from '@engine/ui/UiScaleView';

import About from '@/app/about';
import Guide from '@/app/guide';
import Home from '@/app/index';
import Inventory from '@/app/inventory';
import Levels from '@/app/levels';
import Play from '@/app/play';
import Settings from '@/app/settings';
import Shop from '@/app/shop';
import Upgrade from '@/app/upgrade';
import { GameOverModal } from '@/components/GameOverModal';
import { LeaveModal } from '@/components/LeaveModal';
import { Loader } from '@/components/Loader';
import { OtaUpdateModal } from '@/components/OtaUpdateModal';
import { RotateDeviceOverlay } from '@/components/RotateDeviceOverlay';
import { AmountModal } from '@/components/TrunkLoader/AmountModal';
import { INTRO_LEVEL, type LevelId } from '@/constants/levels';
import type { GameEntities } from '@/game/entities';
import type { GameSnapshot } from '@/game/snapshot';
import { useDiveIncomeStore, useIntroStore, useSaveStore, useSettingsStore } from '@/store';
import type { CaseName } from './cases';
import { maxSubmarineUpgrades } from './seedStores';

type CaseSetup = {
  element: ReactElement;
  params?: Record<string, string>;
  pathname?: string;
  /** Changes the seeded stores before the mount. */
  prepare?: () => void;
};

const noop = () => {};
const CARGO = { gold: 12, iron: 40 };

const screen = (element: ReactElement, rest: Omit<CaseSetup, 'element'> = {}): CaseSetup => ({
  ...rest,
  element: <UiScaleView>{element}</UiScaleView>,
});

const createLoop = (levelId: LevelId) =>
  ({
    entities: { levelId, chestIncome: 0, boat: { trunk: CARGO } },
  }) as unknown as GameLoop<GameEntities>;

const leaveDive = (levelId: LevelId): CaseSetup => ({
  element: (
    <LeaveModal
      loop={createLoop(levelId)}
      onCancel={noop}
      onLeave={noop}
      hidden={false}
      isIntroDone
    />
  ),
});

export const CASE_SETUPS: Record<CaseName, CaseSetup> = {
  home: screen(<Home />),
  'home-intro-offer': screen(<Home />, {
    prepare: () => useSettingsStore.setState({ introSeen: false }),
  }),
  'home-dive-offer': screen(<Home />, {
    prepare: () => useIntroStore.setState({ offersDive: true }),
  }),
  'home-tour': screen(<Home />, { prepare: () => useIntroStore.setState({ index: 0 }) }),
  'ota-update': { element: <OtaUpdateModal onRestart={noop} onDismiss={noop} /> },
  play: screen(<Play />, { pathname: '/play' }),
  'play-income': screen(<Play />, {
    pathname: '/play',
    prepare: () => useDiveIncomeStore.setState({ income: 2450 }),
  }),
  'play-continue': screen(<Play />, {
    pathname: '/play',
    prepare: () =>
      useSaveStore.setState({
        snapshots: { regular: { boatTrunk: CARGO } as unknown as GameSnapshot },
      }),
  }),
  levels: screen(<Levels />),
  'levels-scrolled': screen(<Levels />),
  'shop-boats': screen(<Shop />, { pathname: '/shop' }),
  'shop-submarines': screen(<Shop />, { pathname: '/shop' }),
  'shop-items': screen(<Shop />, { pathname: '/shop' }),
  'inventory-submarines': screen(<Inventory />, { pathname: '/inventory' }),
  'inventory-boats': screen(<Inventory />, { pathname: '/inventory' }),
  'inventory-items': screen(<Inventory />, { pathname: '/inventory' }),
  'move-amount': {
    element: (
      <AmountModal
        item="dynamite"
        amount={3}
        max={3}
        onChange={noop}
        onConfirm={noop}
        onCancel={noop}
      />
    ),
  },
  'upgrade-submarine': screen(<Upgrade />, { params: { submarine: 'shrimp' } }),
  'upgrade-submarine-maxed': screen(<Upgrade />, {
    params: { submarine: 'shrimp' },
    prepare: maxSubmarineUpgrades,
  }),
  'upgrade-boat': screen(<Upgrade />, { params: { boat: 'minnow' } }),
  'settings-general': screen(<Settings />, { pathname: '/settings' }),
  'settings-sounds': screen(<Settings />, { pathname: '/settings' }),
  'settings-graphics': screen(<Settings />, { pathname: '/settings' }),
  'settings-graphics-custom': screen(<Settings />, {
    pathname: '/settings',
    prepare: () => useSettingsStore.setState({ graphicsPreset: 'custom' }),
  }),
  'guide-resources': screen(<Guide />, { pathname: '/guide' }),
  'guide-ground': screen(<Guide />, { pathname: '/guide' }),
  'guide-levels': screen(<Guide />, { pathname: '/guide' }),
  'guide-submarine': screen(<Guide />, { pathname: '/guide' }),
  about: screen(<About />),
  'game-over': { element: <GameOverModal price={0} onRestart={noop} hidden={false} /> },
  'game-over-paid': { element: <GameOverModal price={500} onRestart={noop} hidden={false} /> },
  'leave-dive': leaveDive('level_1'),
  'leave-dive-no-reward': {
    ...leaveDive(INTRO_LEVEL),
    prepare: () => useSettingsStore.setState({ introDiveRewarded: true }),
  },
  loader: { element: <Loader /> },
  'rotate-device': { element: <RotateDeviceOverlay /> },
};
