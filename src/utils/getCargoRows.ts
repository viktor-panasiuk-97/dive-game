/** What the cargo holds, one row per name with its kg and credits, `prices` are per kg. */
export function getCargoRows<K extends string>(
  cargo: Readonly<Record<K, number>>,
  prices: Readonly<Record<K, number>>,
) {
  const names = Object.keys(cargo) as K[];

  return names
    .filter((name) => cargo[name] > 0)
    .map((name) => ({ name, weight: cargo[name], price: Math.round(cargo[name] * prices[name]) }));
}
