import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, products, productsByCategory } from '../data/catalog';
import { cedi } from '../lib/format';
import { interleaveByCategory as interleave, shoppable } from '../lib/curate';
import CategoryCard from '../components/CategoryCard';
import Hero from '../components/Hero';
import Icon from '../components/Icon';
import Newsletter from '../components/Newsletter';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import WhyChooseUs from '../components/WhyChooseUs';
import { useShop } from '../context/ShopContext';

const TABS = [
  { key: 'all', label: 'All Products' },
  { key: 'mobiles-electronics', label: 'Electronics' },
  { key: 'home-appliances', label: 'Appliances' },
  { key: 'furniture', label: 'Furniture' },
  { key: 'supermarket', label: 'Supermarket' },
  { key: 'books', label: 'Books' },
];

function CountdownBadge() {
  return (
    <div className="flex items-center gap-1.5">
      {[{ v: '02', l: 'Days' }, { v: '14', l: 'Hrs' }, { v: '35', l: 'Min' }].map((t) => (
        <span key={t.l} className="rounded-lg bg-white/15 px-2.5 py-1.5 text-center backdrop-blur-sm">
          <span className="block font-display text-base font-extrabold leading-none text-white tabular-nums">{t.v}</span>
          <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-wider text-white/70">{t.l}</span>
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState('all');
  const { addToCart } = useShop();

  const deals = useMemo(
    () => interleave(shoppable(products).filter((p) => p.discount > 0))
      .sort((a, b) => b.discount - a.discount)
      .slice(0, 8),
    [],
  );
  const featured = useMemo(() => {
    const pool = tab === 'all'
      ? interleave(shoppable(products).filter((p) => p.featured))
      : productsByCategory(tab);
    return pool.slice(0, 8);
  }, [tab]);
  const arrivals = useMemo(() => interleave(shoppable(products).filter((p) => p.isNew)).slice(0, 4), []);
  const spotlight = deals[0];
  const promoStrip = useMemo(
    () => interleave(shoppable(products).filter((p) => p.featured)).slice(2, 6),
    [],
  );

  return (
    <>
      <Hero />

      {/* ---------- shop by category ---------- */}
      <section className="section" id="categories">
        <div className="shell">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Find What You Need"
            text="From everyday essentials to the latest electronics and stylish home products, explore everything Kiyan's Shop has to offer."
            action={{ label: 'All Categories', to: '/categories' }}
          />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {categories.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- best deals ---------- */}
      <section className="relative overflow-hidden bg-navy-950 py-14 sm:py-20">
        <div className="absolute inset-0 bg-deal-gradient opacity-95" />
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-navy-700/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-crimson-400/30 blur-3xl" />

        <div className="shell relative">
          <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow text-white/80">
                <span className="h-[2px] w-6 rounded-full bg-current" /> Best Deals
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Big Deals. Better Savings.
              </h2>
              <p className="mt-3 text-[15px] font-medium text-white/85">
                Discover exciting offers across your favourite products and categories. Limited-time prices, more value for every cedi.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <CountdownBadge />
              <Link to="/category/best-deals" className="btn bg-white px-6 py-3 text-crimson-700 hover:bg-navy-50">
                Shop Best Deals <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1fr_2.1fr]">
            {/* spotlight deal */}
            {spotlight && (
              <Link
                to={`/product/${spotlight.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md transition-all hover:bg-white/15"
              >
                <div>
                  <span className="chip bg-white text-crimson-700">Deal of the week</span>
                  <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-white">{spotlight.shortName}</h3>
                  <p className="mt-2 text-[13px] font-semibold text-white/75">{spotlight.brand} · {spotlight.categoryName}</p>
                </div>
                <div className="relative my-5 grid flex-1 place-items-center">
                  <span className="absolute h-48 w-48 rounded-full bg-white/20 blur-2xl" />
                  <img
                    src={spotlight.image}
                    alt={spotlight.name}
                    loading="lazy"
                    className="relative max-h-[19rem] w-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <div className="flex items-end gap-2.5">
                    <span className="font-display text-3xl font-extrabold leading-none text-white">{cedi(spotlight.price)}</span>
                    {spotlight.oldPrice && <span className="text-sm font-bold text-white/60 line-through">{cedi(spotlight.oldPrice)}</span>}
                  </div>
                  <p className="mt-2 text-[12.5px] font-extrabold uppercase tracking-wide text-white">
                    Save {spotlight.discount}% today
                  </p>
                  <span className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-[12.5px] font-extrabold uppercase tracking-wide text-crimson-700 transition-colors group-hover:bg-navy-950 group-hover:text-white">
                    Grab this deal <Icon name="arrowRight" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            )}

            {/* deal list */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {deals.slice(1, 7).map((p, i) => (
                <div
                  key={p.id}
                  className="group flex animate-fade-up flex-col rounded-2xl bg-white p-3.5 shadow-lift transition-transform duration-300 hover:-translate-y-1"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="relative">
                    <span className="absolute left-0 top-0 z-10 chip bg-crimson-600 text-white">-{p.discount}%</span>
                    <Link to={`/product/${p.slug}`} className="block aspect-square overflow-hidden rounded-xl bg-navy-50/60 p-2">
                      <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                    </Link>
                  </div>
                  <Link to={`/product/${p.slug}`} className="mt-2.5 line-clamp-2 min-h-[2.4rem] text-[12.5px] font-bold leading-snug text-navy-950 hover:text-navy-700">
                    {p.shortName}
                  </Link>
                  <div className="mt-1.5 flex items-end gap-1.5">
                    <span className="font-display text-[15px] font-extrabold leading-none text-crimson-600">{cedi(p.price)}</span>
                    {p.oldPrice && <span className="text-[11px] font-bold leading-none text-navy-300 line-through">{cedi(p.oldPrice)}</span>}
                  </div>
                  <button
                    onClick={() => addToCart(p)}
                    className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-navy-50 py-2 text-[11px] font-extrabold uppercase tracking-wide text-navy-800 transition-colors hover:bg-navy-700 hover:text-white"
                  >
                    <Icon name="cart" className="h-3.5 w-3.5" /> Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- featured products ---------- */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Featured Products"
            title="Products You'll Love"
            text="Explore some of our most popular products, carefully selected for quality, value and everyday convenience."
            action={{ label: 'Shop All Products', to: '/categories' }}
          />
          <div className="mb-7 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`shrink-0 rounded-full border-2 px-4 py-2 text-[12.5px] font-extrabold uppercase tracking-wide transition-all
                  ${tab === t.key
                    ? 'border-navy-700 bg-navy-700 text-white shadow-lift'
                    : 'border-navy-100 bg-white text-navy-600 hover:border-navy-300 hover:text-navy-900'}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <ProductGrid products={featured} />
        </div>
      </section>

      {/* ---------- promotional banner ---------- */}
      <section className="pb-4">
        <div className="shell">
          <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(100deg,#070f33_0%,#1b31db_52%,#c20d20_100%)]">
            <div
              className="absolute inset-0 opacity-[.09]"
              style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            />
            <span className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <span className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-crimson-500/20 blur-2xl" />
            {/* a strip of real products beats a competing ad creative behind the copy */}
            {/* product images carry their own white backgrounds, so frame them as tiles */}
            <div className="pointer-events-none absolute -bottom-4 right-6 hidden items-end gap-3 lg:flex">
              {promoStrip.map((p, i) => (
                <span
                  key={p.id}
                  className="grid h-24 w-24 place-items-center rounded-2xl border border-white/40 bg-white p-2.5 shadow-2xl xl:h-28 xl:w-28"
                  style={{ transform: `translateY(${i % 2 ? 10 : -8}px) rotate(${i % 2 ? 2.5 : -2.5}deg)` }}
                >
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-contain" />
                </span>
              ))}
            </div>
            <div className="relative grid items-center gap-6 p-7 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="chip border border-white/25 bg-white/10 text-white backdrop-blur-sm">Promotion</span>
                <h2 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Everything You Need. One Shop.
                </h2>
                <p className="mt-3 max-w-xl text-[15px] font-medium text-navy-100">
                  Electronics, groceries, furniture, home appliances, books, lighting, sports equipment and more — all under one roof.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/categories" className="btn-primary px-7 py-3.5">
                    Start Shopping <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                  <Link to="/about" className="btn-outline px-7 py-3.5">Our Story</Link>
                </div>
              </div>
              <ul className="relative grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 lg:pb-28">
                {['7 shopping categories', '65+ products in stock', 'Delivery across Ghana', 'Trusted local & global brands'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-[13px] font-bold text-white backdrop-blur-sm">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-crimson-300" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- new arrivals ---------- */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="New Arrivals"
            title="Something New Just Arrived"
            text="Stay ahead with the latest products added to Kiyan's Shop — from new gadgets and home essentials to furniture and lifestyle products."
            action={{ label: 'Explore New Arrivals', to: '/categories' }}
          />
          <ProductGrid products={arrivals} />
        </div>
      </section>

      <WhyChooseUs />

      {/* ---------- delivery + nationwide ---------- */}
      <section className="section">
        <div className="shell grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-7 text-white sm:p-10">
            <span className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
            <span className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-crimson-600/25" />
            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <Icon name="truck" className="h-7 w-7" />
            </span>
            <h3 className="relative mt-6 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              From Our Shop to Your Door
            </h3>
            <p className="relative mt-3 max-w-md text-[15px] font-medium text-navy-100">
              Shopping should be convenient from beginning to end. Choose your favourite products, place your order
              online and let Kiyan&rsquo;s Shop take care of the rest.
            </p>
            <ul className="relative mt-6 space-y-2.5">
              {['Simple ordering', 'Secure shopping', 'Reliable delivery'].map((t) => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-bold">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-crimson-600">
                    <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn mt-7 bg-white px-6 py-3 text-navy-800 hover:bg-navy-50">
              Arrange a delivery <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 shadow-card sm:p-10">
            <span className="eyebrow"><span className="h-[2px] w-6 rounded-full bg-current" /> Nationwide Shopping</span>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy-950 sm:text-3xl">
              Shopping Made Convenient Across Ghana
            </h3>
            <p className="mt-3 text-[15px] font-medium leading-relaxed text-navy-500">
              With 12 branches across Ghana and a growing online presence, Kiyan&rsquo;s Shop is bringing quality
              products closer to you. Shop online from wherever you are and enjoy a simple, convenient experience.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                { city: 'Accra', n: 4 }, { city: 'Kumasi', n: 2 },
                { city: 'Takoradi', n: 3 }, { city: 'Other regions', n: 3 },
              ].map((b) => (
                <div key={b.city} className="rounded-2xl border border-navy-100 bg-navy-50/50 p-4 transition-colors hover:border-crimson-200 hover:bg-crimson-50/40">
                  <span className="font-display text-3xl font-extrabold leading-none text-navy-950">{b.n}</span>
                  <p className="mt-1.5 text-[12.5px] font-extrabold uppercase tracking-wide text-navy-500">
                    {b.n === 1 ? 'Branch' : 'Branches'}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] font-bold text-crimson-600">
                    <Icon name="pin" className="h-3.5 w-3.5" /> {b.city}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/contact" className="link-arrow mt-7">
              Find a Store <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- customer satisfaction ---------- */}
      <section className="pb-14 sm:pb-20">
        <div className="shell">
          <div className="rounded-3xl border border-navy-100 bg-navy-50/60 p-7 text-center sm:p-12">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-deal-gradient text-white shadow-glow">
              <Icon name="heart" className="h-7 w-7" />
            </span>
            <h2 className="mx-auto mt-6 max-w-2xl h-section">Your Satisfaction Comes First</h2>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] font-medium leading-relaxed text-navy-500">
              Every decision we make starts with our customers. From the products we select to the service we provide,
              we continuously work to make every Kiyan&rsquo;s Shop experience better.
            </p>
            <p className="mt-5 font-display text-lg font-extrabold text-navy-950">
              Quality you can trust. <span className="text-crimson-600">Service you can rely on.</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/about" className="btn-blue px-7 py-3.5">Discover Our Story <Icon name="arrowRight" className="h-4 w-4" /></Link>
              <Link to="/contact" className="btn-ghost px-7 py-3.5">Talk to Our Team</Link>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
