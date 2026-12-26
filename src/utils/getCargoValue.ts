/** Credits the cargo sells for, `prices` are per kg. */
export function getCargoValue<K extends string>(
  cargo: Readonly<Record<K, number>>,
  prices: Readonly<Record<K, number>>,
) {
  const names = Object.keys(cargo) as K[];

  return Math.round(names.reduce((total, name) => total + cargo[name] * prices[name], 0));
}
