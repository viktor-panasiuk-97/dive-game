import { useEffect, useState } from 'react';

const HOLD = 1600; // ms, longer than a suffocation tick so the ticks read as one drop

/** True from the moment the value goes down until it has stayed put for `HOLD`. */
export function useIsDropping(value: number) {
  const [{ previous, dropId }, setDrop] = useState({ previous: value, dropId: 0 });
  const [settledId, setSettledId] = useState(0);

  if (value !== previous) {
    setDrop({ previous: value, dropId: value < previous ? dropId + 1 : dropId });
  }

  useEffect(() => {
    const timeout = setTimeout(() => setSettledId(dropId), HOLD);

    return () => clearTimeout(timeout);
  }, [dropId]);

  return dropId !== settledId;
}
