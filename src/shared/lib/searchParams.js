export function patchSearchParams(params, updates) {
  const next = new URLSearchParams(params);

  for (const [key, value] of Object.entries(updates)) {
    next.delete(key);
    if (value == null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const entry of value) {
        next.append(key, String(entry));
      }
    } else {
      next.set(key, String(value));
    }
  }

  return next;
}
