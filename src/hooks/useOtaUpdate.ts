import * as Updates from 'expo-updates';
import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

const CHECK_INTERVAL = 60 * 60 * 1000; // ms
const isOtaEnabled = () => !__DEV__ && Updates.isEnabled;

// Module state: the menu unmounts on navigation. expo-updates itself checks on cold start.
let lastCheckedAt = Date.now();
let dismissedUpdateTime: number | null = null;

async function downloadUpdateIfDue() {
  if (!isOtaEnabled() || Date.now() - lastCheckedAt < CHECK_INTERVAL) return;
  lastCheckedAt = Date.now();
  try {
    const { isAvailable, isRollBackToEmbedded } = await Updates.checkForUpdateAsync();
    if (isAvailable || isRollBackToEmbedded) await Updates.fetchUpdateAsync();
  } catch {
    // Offline or server error: the next check tries again
  }
}

/** Downloaded OTA update waiting for a restart. Looks for a new one at most hourly, on mount and on return to the foreground. */
export function useOtaUpdate() {
  const { isUpdatePending, downloadedUpdate } = Updates.useUpdates();
  const [dismissedTime, setDismissedTime] = useState(dismissedUpdateTime);
  const updateTime = downloadedUpdate?.createdAt.getTime() ?? null;

  useEffect(() => {
    downloadUpdateIfDue();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') downloadUpdateIfDue();
    });
    return () => subscription.remove();
  }, []);

  const dismiss = () => {
    dismissedUpdateTime = updateTime;
    setDismissedTime(updateTime);
  };

  const restart = async () => {
    dismiss();
    try {
      await Updates.reloadAsync();
    } catch {
      // The game keeps running; the update applies on the next cold start
    }
  };

  return {
    ready: isOtaEnabled() && isUpdatePending && updateTime !== dismissedTime,
    restart,
    dismiss,
  };
}
