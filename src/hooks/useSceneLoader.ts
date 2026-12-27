import { useNavigation, usePreventRemove } from 'expo-router';
import { useEffect, useState } from 'react';

import { useLoaderVisible } from '@engine/EngineGameScene/hooks/useLoaderVisible';

const MIN_LOAD_DURATION = 500; // ms
const LEAVE_DURATION = 400; // ms

type RemoveAction = Parameters<
  NonNullable<Parameters<typeof usePreventRemove>[1]>
>[0]['data']['action'];

/** Keeps the loader up while the scene loads, and shows it before the scene's screen is left. */
export function useSceneLoader() {
  const navigation = useNavigation();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [leaveAction, setLeaveAction] = useState<RemoveAction | null>(null);
  const loading = useLoaderVisible(ready || failed, MIN_LOAD_DURATION);

  usePreventRemove(!leaveAction, ({ data }) => setLeaveAction(data.action));

  useEffect(() => {
    if (!leaveAction) return;

    const timer = setTimeout(() => navigation.dispatch(leaveAction), LEAVE_DURATION);

    return () => clearTimeout(timer);
  }, [leaveAction, navigation]);

  return {
    showsLoader: loading || !!leaveAction,
    setReady,
    fail: (error?: unknown) => {
      console.warn('[LevelScene] load failed', error);
      setFailed(true);
    },
  };
}
