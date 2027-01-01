import { BOAT_UPGRADES } from '@/constants/boatUpgrades';
import { UPGRADE_MODULES, UPGRADES } from '@/constants/upgrades';
import { useInventoryStore, useProfileStore, useSettingsStore } from '@/store';

/** The state every case starts from: a player with some progress and no tour to offer. */
export function seedStores() {
  useSettingsStore.setState({
    introSeen: true,
    graphicsPreset: 'balanced',
    graphicsQuality: 'medium',
    frameRate: '60',
  });
  useProfileStore.setState({ credits: 12345 });
  useInventoryStore.setState({
    boats: ['minnow'],
    submarines: ['shrimp'],
    items: { dynamite: 3, radarRepairBox: 1 },
    boatItems: { minnow: { dynamite: 1 } },
    upgrades: { shrimp: { [UPGRADE_MODULES[0]]: 2 } },
    boatUpgrades: { minnow: { [Object.keys(BOAT_UPGRADES.minnow)[0]]: 1 } },
  });
}

export function maxSubmarineUpgrades() {
  useInventoryStore.setState({
    upgrades: {
      shrimp: Object.fromEntries(
        UPGRADE_MODULES.map((module) => [module, UPGRADES.shrimp[module].length]),
      ),
    },
  });
}
