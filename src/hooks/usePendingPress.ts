import { useEffect, useRef, useState } from 'react';

const PENDING_TIME = 250; // ms

/** Ignores the presses that follow one for a short time, `pending` until it ends. */
export function usePendingPress(onPress: () => void) {
  const [pending, setPending] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const press = () => {
    // The ref, unlike the state, is already set for a press that comes before the next render.
    if (timeoutRef.current !== undefined) return;

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = undefined;
      setPending(false);
    }, PENDING_TIME);
    setPending(true);
    onPress();
  };

  return { pending, press };
}
