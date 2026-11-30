export function parseOrderTimeBounds(query) {
  const bounds = {};
  for (const name of ['from', 'to']) {
    if (query[name] === undefined) continue;
    if (typeof query[name] !== 'string' || query[name].trim() === '') {
      return { error: `${name} must be a finite Unix-millisecond value` };
    }
    const value = Number(query[name]);
    if (!Number.isFinite(value)) {
      return { error: `${name} must be a finite Unix-millisecond value` };
    }
    bounds[name] = value;
  }
  if (bounds.from !== undefined && bounds.to !== undefined && bounds.from > bounds.to) {
    return { error: 'from must be less than or equal to to' };
  }
  return { bounds };
}
