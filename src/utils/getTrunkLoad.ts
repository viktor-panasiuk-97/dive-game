/** Kg of all resources in the trunk. */
export function getTrunkLoad(trunk: Readonly<Record<string, number>>) {
  let total = 0;

  for (const resource in trunk) total += trunk[resource];

  return total;
}
