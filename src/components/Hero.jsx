import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, heroSlides } from '../data/catalog';
import Icon from './Icon';

const DURATION = 6500;

const CAT_ICON = {
  lighting: 'spark', books: 'leaf', 'mobiles-electronics': 'package', 'home-appliances': 'store',
  supermarket: 'cart', 'sports-fitness': 'shield', furniture: 'grid', 'best-deals': 'tag',
};

/* The banner artwork is a set of finished 1500x400 promo creatives with their own
   headlines and logos, so each one is shown whole inside a framed card rather than
   cropped full-bleed behind the site's own copy. */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const total = heroSlides.length;
  const slide = heroSlides[index];

  const go = useCallback((next) => setIndex(((next % total) + total) % total), [total]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [index, paused, go]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(index + 1);
      if (e.key === 'ArrowLeft') go(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, go]);

  const onTouchStart = (e) => { touch.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touch.current == null) return;
    const delta = e.changedTouches[0].clientX - touch.current;
    if (Math.abs(delta) > 55) go(index + (delta < 0 ? 1 : -1));
    touch.current = null;
  };

  return (
    <section className="relative overflow-hidden bg-navy-950" aria-roledescription="carousel" aria-label="Featured promotions">
      {/* backdrop: brand gradient that shifts with the active slide's theme */}
      <div
        className={`absolute inset-0 transition-[background] duration-1000
          ${slide.theme === 'red'
            ? 'bg-[linear-gradient(112deg,#070f33_0%,#0d1b57_28%,#851320_78%,#c20d20_100%)]'
            : 'bg-[linear-gradient(112deg,#070f33_0%,#0d1b57_32%,#1b31db_78%,#2141ef_100%)]'}`}
      />
      <div
        className="absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
      />
      <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-royal-500/25 blur-3xl" />
      <div className="absolute -bottom-32 right-1/3 h-96 w-96 rounded-full bg-crimson-600/25 blur-3xl" />

      <div
        className="shell relative grid items-center gap-10 py-12 lg:grid-cols-[minmax(0,44%)_minmax(0,56%)] lg:gap-12 lg:py-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* ---------- copy ---------- */}
        <div className="relative">
          <span
            key={`eyebrow-${index}`}
            className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[.18em] text-white backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson-400" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-crimson-500" />
            </span>
            {slide.eyebrow}
          </span>

          <h1
            key={`title-${index}`}
            className="mt-5 animate-fade-up font-display text-[2.15rem] font-extrabold leading-[1.06] tracking-tight text-white text-balance sm:text-[2.9rem] lg:text-[3.3rem]"
            style={{ animationDelay: '70ms' }}
          >
            {slide.title}
          </h1>

          <p
            key={`text-${index}`}
            className="mt-5 max-w-xl animate-fade-up text-[15px] font-medium leading-relaxed text-navy-100 sm:text-[17px]"
            style={{ animationDelay: '140ms' }}
          >
            {slide.text}
          </p>

          <div key={`cta-${index}`} className="mt-8 flex animate-fade-in flex-wrap items-center gap-3">
            <Link to={slide.primary.to} className="btn-primary px-7 py-3.5 text-[15px]">
              {slide.primary.label} <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link to={slide.secondary.to} className="btn-outline px-7 py-3.5 text-[15px]">
              {slide.secondary.label}
            </Link>
          </div>

          <ul className="mt-9 grid max-w-lg gap-2.5 sm:grid-cols-3">
            {[
              { icon: 'truck', label: 'Free delivery', sub: 'Over ₵500' },
              { icon: 'shield', label: 'Secure', sub: 'Trusted checkout' },
              { icon: 'refresh', label: '30-day', sub: 'Easy returns' },
            ].map((t) => (
              <li key={t.label} className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[.07] px-3 py-2.5 backdrop-blur-sm">
                <Icon name={t.icon} className="h-[18px] w-[18px] shrink-0 text-crimson-300" />
                <span className="leading-tight">
                  <span className="block text-[12px] font-extrabold text-white">{t.label}</span>
                  <span className="block text-[10.5px] font-semibold text-navy-200">{t.sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- banner slideshow ---------- */}
        <div className="relative">
          {/* active banner, shown whole at its native 15:4 proportions */}
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-1.5 shadow-2xl backdrop-blur-sm sm:rounded-3xl sm:p-2">
            <div className="relative aspect-[15/4] overflow-hidden rounded-xl bg-white sm:rounded-2xl">
              {heroSlides.map((s, i) => (
                <img
                  key={s.image + i}
                  src={s.image}
                  alt={s.eyebrow}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  className={`absolute inset-0 h-full w-full object-contain object-center transition-all duration-[900ms] ease-out
                    ${i === index ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'}`}
                  aria-hidden={i !== index}
                />
              ))}

              {/* arrows */}
              <button
                onClick={() => go(index - 1)}
                aria-label="Previous promotion"
                className="absolute left-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy-950/10 bg-white/85 text-navy-900 shadow-card backdrop-blur-sm transition-all hover:bg-crimson-600 hover:text-white sm:grid"
              >
                <Icon name="chevronLeft" className="h-[18px] w-[18px]" />
              </button>
              <button
                onClick={() => go(index + 1)}
                aria-label="Next promotion"
                className="absolute right-2 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-navy-950/10 bg-white/85 text-navy-900 shadow-card backdrop-blur-sm transition-all hover:bg-crimson-600 hover:text-white sm:grid"
              >
                <Icon name="chevronRight" className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* floating badge */}
            <span className="absolute -left-2 -top-2 hidden rotate-[-6deg] items-center gap-1.5 rounded-xl bg-crimson-600 px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-glow sm:flex">
              <Icon name="tag" className="h-3.5 w-3.5" /> In-store &amp; online
            </span>
          </div>

          {/* thumbnails double as slide controls */}
          {/* dots on phones, artwork thumbnails from sm up */}
          <div className="mt-4 flex items-center justify-center gap-2 sm:hidden">
            {heroSlides.map((s, i) => (
              <button
                key={`dot-${i}`}
                onClick={() => go(i)}
                aria-label={`Show promotion ${i + 1}`}
                aria-current={i === index}
                className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-7 bg-crimson-500' : 'w-2 bg-white/35'}`}
              />
            ))}
          </div>

          <div className="mt-3 hidden grid-cols-4 gap-2 sm:mt-4 sm:grid sm:gap-3">
            {heroSlides.map((s, i) => (
              <button
                key={`thumb-${i}`}
                onClick={() => go(i)}
                aria-label={`Show promotion ${i + 1}: ${s.eyebrow}`}
                aria-current={i === index}
                className={`group relative overflow-hidden rounded-xl border-2 transition-all duration-300
                  ${i === index ? 'border-crimson-500 shadow-glow' : 'border-white/20 opacity-60 hover:opacity-100'}`}
              >
                <span className="block aspect-[15/4] bg-white">
                  <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </span>
                <span className={`absolute inset-x-0 bottom-0 h-[3px] bg-crimson-500 transition-transform duration-300 ${i === index ? 'scale-x-100' : 'scale-x-0'}`} />
              </button>
            ))}
          </div>

          {/* progress + counter */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                key={`bar-${index}-${paused}`}
                className="h-full rounded-full bg-crimson-500"
                style={{
                  width: paused ? '35%' : '100%',
                  transition: `width ${paused ? 300 : DURATION}ms linear`,
                  animation: paused ? 'none' : undefined,
                }}
              />
            </div>
            <span className="text-[11px] font-extrabold tabular-nums text-white/70">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="grid h-7 w-7 place-items-center rounded-full border border-white/25 text-white/80 transition-colors hover:bg-white/15"
            >
              <Icon name={paused ? 'chevronRight' : 'minus'} className="h-3.5 w-3.5" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>

      {/* category quick-rail on the hero seam */}
      <div className="relative z-10 bg-white">
        <div className="shell">
          <div className="-mt-8 flex gap-2 overflow-x-auto rounded-2xl border border-navy-100 bg-white p-3 shadow-lift no-scrollbar">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className="group flex min-w-[118px] flex-1 flex-col items-center gap-2 rounded-xl px-3 py-3 text-center transition-colors hover:bg-navy-50"
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl text-white shadow-card transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105
                    ${c.accent === 'red' ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}
                >
                  <Icon name={CAT_ICON[c.slug] || 'grid'} className="h-5 w-5" />
                </span>
                <span className="text-[12px] font-extrabold leading-tight text-navy-900 group-hover:text-navy-700">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
