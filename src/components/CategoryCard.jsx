import { Link } from 'react-router-dom';
import { productsByCategory } from '../data/catalog';
import Icon from './Icon';

const CAT_ICON = {
  lighting: 'spark', books: 'leaf', 'mobiles-electronics': 'package', 'home-appliances': 'store',
  supermarket: 'cart', 'sports-fitness': 'shield', furniture: 'grid', 'best-deals': 'tag',
};

export default function CategoryCard({ category, index = 0, variant = 'default' }) {
  const items = productsByCategory(category.slug);
  const thumbs = items.slice(0, 3);
  const red = category.accent === 'red';
  const wide = variant === 'wide';

  return (
    <Link
      to={`/category/${category.slug}`}
      className={`group relative flex animate-fade-up flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-lift
        ${wide ? 'sm:col-span-2' : ''}`}
      style={{ animationDelay: `${index * 55}ms` }}
    >
      {/* hover wash */}
      <span
        className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${red ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <span
          className={`grid h-12 w-12 place-items-center rounded-xl text-white shadow-card transition-all duration-300 group-hover:bg-white
            ${red ? 'bg-deal-gradient group-hover:text-crimson-600' : 'bg-brand-gradient group-hover:text-navy-800'}`}
        >
          <Icon name={CAT_ICON[category.slug] || 'grid'} className="h-6 w-6" />
        </span>
        <span className="rounded-full border border-navy-100 px-2.5 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-navy-500 transition-colors group-hover:border-white/40 group-hover:text-white">
          {category.count} item{category.count === 1 ? '' : 's'}
        </span>
      </div>

      <h3 className="relative mt-4 font-display text-xl font-extrabold leading-tight text-navy-950 transition-colors group-hover:text-white">
        {category.name}
      </h3>
      <p className="relative mt-1 text-[12px] font-extrabold uppercase tracking-wider text-crimson-600 transition-colors group-hover:text-white/80">
        {category.tagline}
      </p>
      <p className="relative mt-3 flex-1 text-[13.5px] font-medium leading-relaxed text-navy-500 transition-colors group-hover:text-white/85">
        {category.blurb}
      </p>

      <div className="relative mt-5 flex items-center justify-between gap-3">
        <span className="flex -space-x-2.5">
          {thumbs.map((p) => (
            <span key={p.id} className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border-2 border-white bg-navy-50 shadow-sm">
              <img src={p.image} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
            </span>
          ))}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-wide text-navy-800 transition-colors group-hover:text-white">
          {category.cta}
          <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
