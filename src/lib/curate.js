/* Round-robin a product list across its categories so a rail never shows
   four books in a row just because they sort together in the catalog. */
export function interleaveByCategory(pool) {
  const buckets = new Map();
  pool.forEach((p) => {
    if (!buckets.has(p.category)) buckets.set(p.category, []);
    buckets.get(p.category).push(p);
  });
  const lists = [...buckets.values()];
  const depth = Math.max(0, ...lists.map((l) => l.length));
  const out = [];
  for (let i = 0; i < depth; i++) lists.forEach((l) => l[i] && out.push(l[i]));
  return out;
}

/* Curated rails should only ever offer things a customer can actually buy. */
export const shoppable = (products) => products.filter((p) => p.inStock);
