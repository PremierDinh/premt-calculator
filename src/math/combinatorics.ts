export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) throw new Error('Invalid factorial');
  if (n > 170) throw new Error('Overflow');
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function nPr(n: number, r: number): number {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(r)) throw new Error('Expected integers');
  if (r < 0 || n < 0 || r > n) throw new Error('Invalid permutation');
  let out = 1;
  for (let i = 0; i < r; i++) {
    out *= n - i;
    if (!Number.isFinite(out)) throw new Error('Overflow');
  }
  return out;
}

export function nCr(n: number, r: number): number {
  if (!Number.isSafeInteger(n) || !Number.isSafeInteger(r)) throw new Error('Expected integers');
  if (r < 0 || n < 0 || r > n) throw new Error('Invalid combination');
  r = Math.min(r, n - r);
  let out = 1;
  let exact = 1n;
  for (let i = 1; i <= r; i++) {
    exact = exact * BigInt(n - r + i) / BigInt(i);
    out = Number(exact);
    if (!Number.isFinite(out)) throw new Error('Overflow');
  }
  return out;
}
