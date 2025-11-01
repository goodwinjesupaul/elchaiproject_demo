// Simple in-memory TTL cache (fallback when Redis is unavailable)
// Not for large-scale production but fine for local/dev and small caches

const store = new Map();

function now() {
  return Date.now();
}

function get(key) {
  const entry = store.get(key);
  if (!entry) return null;
  if (entry.expireAt && entry.expireAt < now()) {
    store.delete(key);
    return null;
  }
  return entry.value;
}

function set(key, value, ttlMs) {
  const expireAt = ttlMs && ttlMs > 0 ? now() + ttlMs : 0;
  store.set(key, { value, expireAt });
}

module.exports = {
  get,
  set,
};


