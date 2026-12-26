/** Kg of all resources in the trunk. */
export function getTrunkLoad(trunk: Readonly<Record<string, number>>) {
  return Object.values(trunk).reduce((total, amount) => total + amount, 0);
}
