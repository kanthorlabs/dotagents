export const TAX_BASIS_POINTS = Object.freeze({
  US: 0,
  DE: 1900,
  GB: 2000,
  NO: 2500,
  JP: 1000
});

export function isRegion(region) {
  return Object.hasOwn(TAX_BASIS_POINTS, region);
}

export function taxLabel(region) {
  if (!isRegion(region)) throw new RangeError(`unknown region ${region}`);
  const points = TAX_BASIS_POINTS[region];
  return points === 0 ? "No tax" : `Tax ${points / 100}%`;
}
