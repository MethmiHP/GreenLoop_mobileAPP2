// utils/location.js
export const norm = (s = '') => s.toLowerCase().trim();

export const overlapCount = (a = [], b = []) => {
  const B = new Set(b.map(norm));
  return a.reduce((n, x) => n + (B.has(norm(x)) ? 1 : 0), 0);
};
