import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { categories, getCategory, productsByCategory } from '../data/catalog';
import { cedi } from '../lib/format';
import useDocumentTitle from '../lib/useDocumentTitle';
import Icon from '../components/Icon';
import Newsletter from '../components/Newsletter';
import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import ProductMontage from '../components/ProductMontage';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';

const SORTS = [
  { key: 'featured', label: 'Recommended' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'discount', label: 'Biggest Discount' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'name', label: 'Name: A – Z' },
];

export default function Category() {
  const { slug } = useParams();
  const category = getCategory(slug);
  const all = useMemo(() => (category ? productsByCategory(slug) : []), [slug, category]);

  const [sort, setSort] = useState('featured');
  const [brand, setBrand] = useState('all');
  const [onlyDeals, setOnlyDeals] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useDocumentTitle(category ? `${category.name} — Kiyan's Shop` : "Not found — Kiyan's Shop");

  const priceCap = useMemo(() => Math.ceil(Math.max(...all.map((p) => p.price), 100)), [all]);
  const brands = useMemo(() => [...new Set(all.map((p) => p.brand))].sort(), [all]);

  const visible = useMemo(() => {
    let list = all.filter((p) => {
      if (brand !== 'all' && p.brand !== brand) return false;
      if (onlyDeals && !p.discount) return false;
      if (inStockOnly && !p.inStock) return false;
      if (maxPrice != null && p.price > maxPrice) return false;
      return true;
    });
    const sorters = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      discount: (a, b) => b.discount - a.discount,
      rating: (a, b) => b.rating - a.rating,
      name: (a, b) => a.shortName.localeCompare(b.shortName),
      featured: (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating,
    };
    return [...list].sort(sorters[sort]);
  }, [all, brand, onlyDeals, inStockOnly, maxPrice, sort]);

  if (!category) return <NotFound />;

  const reset = () => { setBrand('all'); setOnlyDeals(false); setInStockOnly(false); setMaxPrice(null); setSort('featured'); };
  const filtersActive = brand !== 'all' || onlyDeals || inStockOnly || maxPrice != null;
  const cheapest = Math.min(...all.map((p) => p.price));
  const bestDiscount = Math.max(0, ...all.map((p) => p.discount));
  const others = categories.filter((c) => c.slug !== slug);

  const Filters = (
    <div className="space-y-6">
      <div>
        <h3 className="text-[11.5px] font-extrabold uppercase tracking-[.16em] text-navy-500">Price range</h3>
        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={priceCap}
            step={Math.max(1, Math.round(priceCap / 100))}
            value={maxPrice ?? priceCap}
            onChange={(e) => {
              const v = Number(e.target.value);
              setMaxPrice(v >= priceCap ? null : v);
            }}
            aria-label="Maximum price"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-navy-100 accent-crimson-600
                       [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-crimson-600 [&::-webkit-slider-thumb]:shadow"
          />
          <p className="mt-2 text-[12.5px] font-bold text-navy-700">
            Up to <span className="text-crimson-600">{cedi(maxPrice ?? priceCap)}</span>
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-[11.5px] font-extrabold uppercase tracking-[.16em] text-navy-500">Brand</h3>
        <ul className="mt-3 space-y-1">
          {['all', ...brands].map((b) => (
            <li key={b}>
              <button
                onClick={() => setBrand(b)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-bold transition-colors
                  ${brand === b ? 'bg-navy-700 text-white' : 'text-navy-700 hover:bg-navy-50'}`}
              >
                {b === 'all' ? 'All brands' : b}
                <span className={`text-[11px] ${brand === b ? 'text-navy-200' : 'text-navy-400'}`}>
                  {b === 'all' ? all.length : all.filter((p) => p.brand === b).length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-[11.5px] font-extrabold uppercase tracking-[.16em] text-navy-500">Availability</h3>
        <div className="mt-3 space-y-2">
          {[
            { label: 'On promotion only', checked: onlyDeals, toggle: () => setOnlyDeals((v) => !v) },
            { label: 'In stock only', checked: inStockOnly, toggle: () => setInStockOnly((v) => !v) },
          ].map((c) => (
            <label key={c.label} className="group flex cursor-pointer items-center gap-2.5 text-[13px] font-bold text-navy-700">
              {/* the input owns the state — the box is presentation only, otherwise a click
                  on the box would toggle twice (once here, once via the label) */}
              <input type="checkbox" checked={c.checked} onChange={c.toggle} className="peer sr-only" />
              <span
                aria-hidden="true"
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-navy-100
                  ${c.checked ? 'border-crimson-600 bg-crimson-600 text-white' : 'border-navy-200 bg-white group-hover:border-navy-400'}`}
              >
                {c.checked && <Icon name="check" className="h-3 w-3" strokeWidth={4} />}
              </span>
              {c.label}
            </label>
          ))}
        </div>
      </div>

      {filtersActive && (
        <button onClick={reset} className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-navy-100 py-2.5 text-[12px] font-extrabold uppercase tracking-wide text-navy-600 transition-colors hover:border-crimson-600 hover:text-crimson-600">
          <Icon name="refresh" className="h-4 w-4" /> Clear filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <PageHero
        eyebrow={category.tagline}
        title={category.name}
        text={category.blurb}
        theme={category.accent}
        crumbs={[{ label: 'All Categories', to: '/categories' }, { label: category.name }]}
        art={<ProductMontage products={all.filter((p) => p.inStock)} />}
        stats={[
          { value: category.count, label: 'Products' },
          { value: cedi(cheapest).replace('.00', ''), label: 'From' },
          { value: bestDiscount ? `-${bestDiscount}%` : 'New', label: bestDiscount ? 'Best saving' : 'Fresh stock' },
          { value: '24–72h', label: 'Delivery' },
        ]}
      />

      <section className="section">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row">
            {/* sidebar */}
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-40 rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
                <div className="mb-5 flex items-center gap-2 border-b border-navy-50 pb-4">
                  <Icon name="sliders" className="h-[18px] w-[18px] text-navy-700" />
                  <h2 className="font-display text-sm font-extrabold uppercase tracking-wide text-navy-950">Filters</h2>
                </div>
                {Filters}
              </div>

              <div className="mt-4 rounded-2xl bg-deal-gradient p-5 text-white">
                <Icon name="tag" className="h-6 w-6" />
                <p className="mt-3 font-display text-base font-extrabold leading-snug">Save more in our Best Deals aisle</p>
                <Link to="/category/best-deals" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide underline decoration-2 underline-offset-4 hover:no-underline">
                  Shop deals <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>

            {/* results */}
            <div className="min-w-0 flex-1">
              <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-navy-100 bg-white p-3.5 shadow-card">
                <p className="text-[13px] font-bold text-navy-700">
                  Showing <span className="text-crimson-600">{visible.length}</span> of {all.length} products
                </p>
                <button
                  onClick={() => setFiltersOpen((v) => !v)}
                  className="ml-auto flex items-center gap-1.5 rounded-full border-2 border-navy-100 px-4 py-2 text-[12px] font-extrabold uppercase tracking-wide text-navy-700 transition-colors hover:border-navy-700 lg:hidden"
                >
                  <Icon name="filter" className="h-4 w-4" /> Filters {filtersActive && <span className="h-1.5 w-1.5 rounded-full bg-crimson-600" />}
                </button>
                <label className="flex items-center gap-2 lg:ml-auto">
                  <span className="hidden text-[11.5px] font-extrabold uppercase tracking-wider text-navy-400 sm:block">Sort by</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="cursor-pointer rounded-full border-2 border-navy-100 bg-white px-4 py-2 text-[12.5px] font-bold text-navy-800 outline-none transition-colors focus:border-navy-600"
                  >
                    {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                  </select>
                </label>
              </div>

              {filtersOpen && (
                <div className="mb-6 rounded-2xl border border-navy-100 bg-white p-5 shadow-card lg:hidden">{Filters}</div>
              )}

              {visible.length > 0 ? (
                <ProductGrid products={visible} />
              ) : (
                <div className="rounded-2xl border-2 border-dashed border-navy-200 bg-navy-50/40 py-16 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-navy-300 shadow-card">
                    <Icon name="search" className="h-7 w-7" />
                  </span>
                  <p className="mt-4 font-display text-lg font-extrabold text-navy-950">No products match those filters</p>
                  <p className="mt-1.5 text-sm font-medium text-navy-500">Try widening your price range or clearing the filters.</p>
                  <button onClick={reset} className="btn-blue mt-5">Clear all filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* keep shopping */}
      <section className="pb-14 sm:pb-20">
        <div className="shell">
          <SectionHeading eyebrow="Keep Shopping" title="Explore Other Categories" />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {others.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group flex flex-col items-center gap-2.5 rounded-2xl border border-navy-100 bg-white p-4 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl bg-navy-50">
                  <img src={productsByCategory(c.slug)[0]?.image} alt="" loading="lazy" className="h-full w-full object-contain p-1.5 transition-transform group-hover:scale-110" />
                </span>
                <span className="text-[12.5px] font-extrabold leading-tight text-navy-950 group-hover:text-crimson-600">{c.name}</span>
                <span className="text-[11px] font-bold text-navy-400">{c.count} items</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
