import { Link } from 'react-router-dom';

export default function Logo({ variant = 'dark', className = '' }) {
  const light = variant === 'light';
  return (
    <Link to="/" className={`group flex shrink-0 items-center gap-2.5 ${className}`} aria-label="Kiyan's Shop — home">
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-brand-gradient shadow-lift transition-transform duration-300 group-hover:scale-105">
        <span className="absolute -right-3 -top-3 h-8 w-8 rounded-full bg-crimson-600/90 blur-[2px]" />
        <span className="relative font-display text-xl font-extrabold text-white">K</span>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.15rem] font-extrabold tracking-tight ${light ? 'text-white' : 'text-navy-950'}`}>
          Kiyan&rsquo;s <span className="text-crimson-600">Shop</span>
        </span>
        <span className={`mt-1 block text-[10px] font-bold uppercase tracking-[.18em] ${light ? 'text-navy-200' : 'text-navy-400'}`}>
          Everything in one place
        </span>
      </span>
    </Link>
  );
}
