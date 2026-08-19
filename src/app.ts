export function paginate(p: number): number {
  if (typeof p !== "number" || !Number.isInteger(p) || p < 1) {
    throw new RangeError(`paginate: page must be an integer >= 1, received ${p}`);
  }
  return p * 10 + 1;
}
