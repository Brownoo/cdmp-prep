// Pure helpers shared by the app and the tests.

/** Stable short id from text (djb2). Used for question and flashcard ids. */
export function hash(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/**
 * Split n exam questions across knowledge areas in proportion to their weight
 * (largest-remainder method), so the counts always add up to n.
 */
export function allocate(n, areas) {
  const total = areas.reduce((s, a) => s + a.w, 0);
  const counts = areas.map(a => ({ k: a.k, exact: a.w * n / total }));
  counts.forEach(c => { c.n = Math.floor(c.exact); });
  let rem = n - counts.reduce((s, c) => s + c.n, 0);
  counts.slice().sort((x, y) => (y.exact - y.n) - (x.exact - x.n)).forEach(c => { if (rem > 0) { c.n++; rem--; } });
  return counts;
}

/** CDMP level for a percentage score. */
export function tier(p) {
  if (p == null) return { name: 'Not enough data', cls: '' };
  if (p >= 80) return { name: 'Master level (80%+)', cls: 'strong' };
  if (p >= 70) return { name: 'Practitioner level (70%+)', cls: 'strong' };
  if (p >= 60) return { name: 'Associate level (60%+)', cls: '' };
  return { name: 'Below passing (under 60%)', cls: 'weak' };
}
