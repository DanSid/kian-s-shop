import { Link } from 'react-router-dom';

/* Hero artwork: one lead product plus two stacked tiles. A fixed three-tile
   composition means it never leaves a hole for categories with few products.
   Product shots ship with white backgrounds, so each sits on its own card. */
export default function ProductMontage({ products, className = '' }) {
  const items = products.slice(0, 3);
  if (!items.length) return null;
  const [lead, ...rest] = items;

  return (
    <div className={`relative mx-auto max-w-md ${className}`}>
      <span className="absolute -inset-6 rounded-[2.5rem] bg-white/[.06]" />
      <div className="relative grid grid-cols-5 gap-3">
        <Link
          to={`/product/${lead.slug}`}
          title={lead.name}
          className="col-span-3 grid animate-fade-up place-items-center rounded-3xl border border-white/25 bg-white p-5 shadow-2xl transition-transform duration-300 hover:-translate-y-1"
        >
          <img src={lead.image} alt={lead.name} className="aspect-square w-full object-contain" />
        </Link>

        <div className="col-span-2 flex flex-col gap-3">
          {rest.map((p, i) => (
            <Link
              key={p.id}
              to={`/product/${p.slug}`}
              title={p.name}
              className="grid flex-1 animate-fade-up place-items-center rounded-2xl border border-white/25 bg-white p-3 shadow-xl transition-transform duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${120 + i * 90}ms` }}
            >
              <img src={p.image} alt={p.name} loading="lazy" className="max-h-28 w-full object-contain" />
            </Link>
          ))}
          {rest.length === 0 && (
            <span className="grid flex-1 place-items-center rounded-2xl border border-white/20 bg-white/10 text-[11px] font-extrabold uppercase tracking-wider text-white/70">
              In stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
