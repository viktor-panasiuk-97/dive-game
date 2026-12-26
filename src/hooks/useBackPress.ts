import { useEffect } from 'react';
import { BackHandler } from 'react-native';

/** Handles the Android back button instead of the navigation while mounted. */
export function useBackPress(onBack: () => void) {
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();

      return true;
    });

    return () => subscription.remove();
  }, [onBack]);
}
