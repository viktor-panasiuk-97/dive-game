/** Credits the cargo sells for, `prices` are per kg; each resource is rounded as in `getCargoRows`. */
export function getCargoValue<K extends string>(
  cargo: Readonly<Record<K, number>>,
  prices: Readonly<Record<K, number>>,
) {
  const names = Object.keys(cargo) as K[];

  return names.reduce((total, name) => total + Math.round(cargo[name] * prices[name]), 0);
}
