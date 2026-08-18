import { Link } from 'react-router-dom';
import Icon from './Icon';

/* Shared inner-page banner. `art` renders on the right on large screens — pass a
   product montage rather than a promo creative, so the artwork never fights the title. */
export default function PageHero({ eyebrow, title, text, theme = 'blue', crumbs = [], children, stats, art }) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div
        className={`absolute inset-0 ${
          theme === 'red'
            ? 'bg-[linear-gradient(105deg,#490510_0%,#851320_42%,#1b31db_100%)]'
            : 'bg-[linear-gradient(105deg,#070f33_0%,#0d1b57_38%,#1b31db_78%,#a00f1f_100%)]'
        }`}
      />
      <div
        className="absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
      />
      <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-28 left-1/4 h-72 w-72 rounded-full bg-crimson-600/20 blur-3xl" />

      <div className="shell relative py-12 sm:py-16">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-[12px] font-bold text-navy-200">
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <Icon name="chevronRight" className="h-3 w-3 text-navy-400" strokeWidth={3} />
                {c.to && i < crumbs.length - 1 ? (
                  <Link to={c.to} className="transition-colors hover:text-white">{c.label}</Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className={art ? 'grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]' : ''}>
          <div className={art ? '' : 'max-w-3xl'}>
            {eyebrow && (
              <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[.2em] text-white backdrop-blur-sm">
                {eyebrow}
              </span>
            )}
            <h1 className="mt-4 animate-fade-up font-display text-[2rem] font-extrabold leading-[1.08] tracking-tight text-white text-balance sm:text-[2.9rem]" style={{ animationDelay: '70ms' }}>
              {title}
            </h1>
            {text && (
              <p className="mt-4 max-w-2xl animate-fade-up text-[15px] font-medium leading-relaxed text-navy-100 sm:text-base" style={{ animationDelay: '140ms' }}>
                {text}
              </p>
            )}
            {children && <div className="mt-7 animate-fade-up" style={{ animationDelay: '210ms' }}>{children}</div>}

            {stats && (
              <dl className="mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3.5 backdrop-blur-sm">
                    <dd className="font-display text-2xl font-extrabold leading-none text-white">{s.value}</dd>
                    <dt className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wider text-navy-200">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {art && <div className="hidden lg:block">{art}</div>}
        </div>
      </div>
    </section>
  );
}
