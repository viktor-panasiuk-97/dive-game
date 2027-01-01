/** @jest-environment node */
import { type CaseName, SNAPSHOT_CASES } from '@/components/testing/snapshots/cases';
import { getShots, testShots } from '@/components/testing/snapshots/testShots';

describe('ui snapshots', () => {
  testShots(getShots(Object.keys(SNAPSHOT_CASES) as CaseName[]));
});
