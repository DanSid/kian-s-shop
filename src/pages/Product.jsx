import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct, productsByCategory } from '../data/catalog';
import { cedi } from '../lib/format';
import useDocumentTitle from '../lib/useDocumentTitle';
import Icon from '../components/Icon';
import ProductGrid from '../components/ProductGrid';
import SectionHeading from '../components/SectionHeading';
import Stars from '../components/Stars';
import { useShop } from '../context/ShopContext';
import NotFound from './NotFound';

const PERKS = [
  { icon: 'truck', title: 'Free delivery over ₵500', text: 'Nationwide, 24–72 hours' },
  { icon: 'refresh', title: '30-day returns', text: 'Simple, hassle-free process' },
  { icon: 'shield', title: 'Genuine products', text: 'Sourced from trusted suppliers' },
  { icon: 'headset', title: 'Friendly support', text: 'Mon–Sat, 8:00am – 8:00pm' },
];

export default function Product() {
  const { slug } = useParams();
  const product = getProduct(slug);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('details');
  const { addToCart, toggleWishlist, inWishlist, setCartOpen } = useShop();

  useDocumentTitle(product ? `${product.shortName} — Kiyan's Shop` : "Not found — Kiyan's Shop");

  const related = useMemo(
    () => (product ? productsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4) : []),
    [product],
  );

  if (!product) return <NotFound />;
  const wished = inWishlist(product.id);
  const saving = product.oldPrice ? product.oldPrice - product.price : 0;

  return (
    <>
      {/* breadcrumb */}
      <div className="border-b border-navy-100 bg-navy-50/50">
        <div className="shell flex flex-wrap items-center gap-1.5 py-3.5 text-[12px] font-bold text-navy-500">
          <Link to="/" className="transition-colors hover:text-crimson-600">Home</Link>
          <Icon name="chevronRight" className="h-3 w-3" strokeWidth={3} />
          <Link to="/categories" className="transition-colors hover:text-crimson-600">Categories</Link>
          <Icon name="chevronRight" className="h-3 w-3" strokeWidth={3} />
          <Link to={`/category/${product.category}`} className="transition-colors hover:text-crimson-600">{product.categoryName}</Link>
          <Icon name="chevronRight" className="h-3 w-3" strokeWidth={3} />
          <span className="truncate text-navy-950">{product.shortName}</span>
        </div>
      </div>

      <section className="py-8 sm:py-12">
        <div className="shell grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* gallery */}
          <div>
            <div className="relative overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-b from-navy-50 to-white p-6 shadow-card sm:p-10">
              <div className="absolute left-5 top-5 z-10 flex flex-col gap-2">
                {product.discount > 0 && <span className="chip bg-crimson-600 text-white shadow-sm">-{product.discount}% off</span>}
                {product.isNew && <span className="chip bg-navy-700 text-white shadow-sm">New arrival</span>}
              </div>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`absolute right-5 top-5 z-10 grid h-11 w-11 place-items-center rounded-full border-2 transition-colors
                  ${wished ? 'border-crimson-200 bg-crimson-50 text-crimson-600' : 'border-navy-100 bg-white text-navy-400 hover:text-crimson-600'}`}
              >
                <Icon name="heart" filled={wished} />
              </button>
              <img src={product.image} alt={product.name} className="mx-auto aspect-square w-full max-w-lg animate-fade-in object-contain" />
            </div>

            {related.length > 0 && (
              <div className="mt-5">
                <p className="mb-2.5 text-[11px] font-extrabold uppercase tracking-[.16em] text-navy-400">
                  Others in {product.categoryName}
                </p>
                <div className="grid grid-cols-4 gap-3">
                  {related.slice(0, 4).map((p) => (
                    <Link
                      key={p.id}
                      to={`/product/${p.slug}`}
                      title={p.name}
                      className="aspect-square overflow-hidden rounded-xl border-2 border-navy-100 bg-navy-50/60 p-2 transition-all hover:-translate-y-0.5 hover:border-navy-300"
                    >
                      <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-contain" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* buy box */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Link to={`/category/${product.category}`} className="chip bg-navy-50 text-navy-700 transition-colors hover:bg-navy-100">
                {product.categoryName}
              </Link>
              <span className="text-[11px] font-extrabold uppercase tracking-[.16em] text-navy-400">{product.brand}</span>
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-[2.1rem]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Stars rating={product.rating} reviews={product.reviews} size="lg" />
              <span className={`flex items-center gap-1.5 text-[12.5px] font-extrabold ${product.inStock ? 'text-emerald-600' : 'text-crimson-600'}`}>
                <span className={`h-2 w-2 rounded-full ${product.inStock ? 'bg-emerald-500' : 'bg-crimson-500'}`} />
                {product.inStock ? `In stock — ${product.unitsLeft} available` : 'Currently out of stock'}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="font-display text-4xl font-extrabold leading-none text-navy-950">{cedi(product.price)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-base font-bold text-navy-300 line-through">{cedi(product.oldPrice)}</span>
                    <span className="chip bg-crimson-600 text-white">Save {cedi(saving)}</span>
                  </>
                )}
              </div>
              <p className="mt-2 text-[12.5px] font-semibold text-navy-500">
                Price includes VAT. Delivery calculated at checkout — free on orders over ₵500.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="flex items-center justify-between rounded-xl border-2 border-navy-200 bg-white px-2 py-1.5 sm:w-36">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-9 w-9 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-navy-50 hover:text-crimson-600">
                    <Icon name="minus" className="h-4 w-4" strokeWidth={3} />
                  </button>
                  <span className="font-display text-base font-extrabold tabular-nums text-navy-950">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity" className="grid h-9 w-9 place-items-center rounded-lg text-navy-700 transition-colors hover:bg-navy-50">
                    <Icon name="plus" className="h-4 w-4" strokeWidth={3} />
                  </button>
                </div>
                <button
                  onClick={() => addToCart(product, qty)}
                  disabled={!product.inStock}
                  className={`flex-1 ${product.inStock ? 'btn-primary' : 'btn cursor-not-allowed bg-navy-100 text-navy-400'}`}
                >
                  <Icon name="cart" className="h-[18px] w-[18px]" />
                  {product.inStock ? 'Add to cart' : 'Out of stock'}
                </button>
                <button
                  onClick={() => { if (product.inStock) { addToCart(product, qty); setCartOpen(true); } }}
                  disabled={!product.inStock}
                  className={`${product.inStock ? 'btn-blue' : 'btn cursor-not-allowed bg-navy-100 text-navy-400'} sm:px-6`}
                >
                  Buy now
                </button>
              </div>
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {PERKS.map((p) => (
                <li key={p.title} className="flex items-start gap-2.5 rounded-xl border border-navy-100 bg-white p-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy-700">
                    <Icon name={p.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[12.5px] font-extrabold leading-tight text-navy-950">{p.title}</span>
                    <span className="mt-0.5 block text-[11.5px] font-medium text-navy-400">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            {/* tabs */}
            <div className="mt-8">
              <div className="flex gap-1 border-b-2 border-navy-100">
                {[
                  { key: 'details', label: 'Product details' },
                  { key: 'delivery', label: 'Delivery & returns' },
                  { key: 'support', label: 'Support' },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`-mb-0.5 border-b-[3px] px-4 py-2.5 text-[12.5px] font-extrabold uppercase tracking-wide transition-colors
                      ${tab === t.key ? 'border-crimson-600 text-navy-950' : 'border-transparent text-navy-400 hover:text-navy-700'}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="pt-5 text-[14px] font-medium leading-relaxed text-navy-600">
                {tab === 'details' && (
                  <div className="space-y-3">
                    <p>
                      The {product.name} is part of our {product.categoryName.toLowerCase()} range at Kiyan&rsquo;s Shop,
                      selected from trusted suppliers for everyday reliability and value.
                    </p>
                    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {[
                        ['Brand', product.brand],
                        ['Category', product.categoryName],
                        ['Product code', product.id.toUpperCase()],
                        ['Availability', product.inStock ? 'In stock' : 'Out of stock'],
                        ['Warranty', 'Supplier warranty applies'],
                        ['Rating', `${product.rating.toFixed(1)} / 5 from ${product.reviews} reviews`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4 border-b border-navy-50 py-1.5">
                          <dt className="text-[12.5px] font-extrabold uppercase tracking-wide text-navy-400">{k}</dt>
                          <dd className="text-right text-[13px] font-bold text-navy-900">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
                {tab === 'delivery' && (
                  <div className="space-y-3">
                    <p>Orders placed before 2:00pm are dispatched the same working day from our Dzorwulu warehouse.</p>
                    <ul className="space-y-2">
                      {[
                        'Accra & Tema: 24 hours',
                        'Kumasi & Takoradi: 48 hours',
                        'Other regions: 48–72 hours',
                        'Free delivery on orders over ₵500',
                        'Collect free of charge from any of our 12 branches',
                      ].map((t) => (
                        <li key={t} className="flex items-start gap-2.5">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-600" strokeWidth={3} /> {t}
                        </li>
                      ))}
                    </ul>
                    <p>Unhappy with a purchase? Return it within 30 days in its original packaging for an exchange or refund.</p>
                  </div>
                )}
                {tab === 'support' && (
                  <div className="space-y-3">
                    <p>Our team is happy to help with product questions, bulk orders and after-sales support.</p>
                    <div className="flex flex-wrap gap-3">
                      <a href="tel:+233302123456" className="btn-ghost"><Icon name="phone" className="h-4 w-4" /> +233 30 212 3456</a>
                      <Link to="/contact" className="btn-blue"><Icon name="mail" className="h-4 w-4" /> Send a message</Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-t border-navy-100 bg-navy-50/40">
          <div className="shell">
            <SectionHeading
              eyebrow="You may also like"
              title={`More from ${product.categoryName}`}
              action={{ label: `All ${product.categoryName}`, to: `/category/${product.category}` }}
            />
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
