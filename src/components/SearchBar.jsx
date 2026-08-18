import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/catalog';
import { cedi } from '../lib/format';
import Icon from './Icon';

const HINTS = ['smart tv', 'air fryer', 'sofa', 'samsung', 'led bulb', 'books', 'blender'];

export default function SearchBar({ onNavigate, autoFocus = false, size = 'md' }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(0);
  const wrap = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const id = setInterval(() => setHint((h) => (h + 1) % HINTS.length), 2800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onDoc = (e) => {
      if (wrap.current && !wrap.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const term = q.trim().toLowerCase();
  const results = term.length < 2
    ? []
    : products
        .filter((p) => (p.name + ' ' + p.brand + ' ' + p.categoryName).toLowerCase().includes(term))
        .slice(0, 6);

  const submit = (e) => {
    e.preventDefault();
    if (!term) return;
    setOpen(false);
    onNavigate?.();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div ref={wrap} className="relative w-full">
      <form onSubmit={submit} role="search" className="relative flex w-full items-center">
        <Icon name="search" className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-navy-400" />
        <input
          type="search"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => { setQ(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          aria-label="Search products"
          placeholder={`Search for "${HINTS[hint]}"...`}
          className={`w-full rounded-full border-2 border-navy-100 bg-navy-50/60 pl-11 pr-28 font-medium text-navy-950 outline-none
                      transition-all placeholder:text-navy-400 focus:border-navy-600 focus:bg-white focus:ring-4 focus:ring-navy-100
                      ${size === 'lg' ? 'py-3.5 text-[15px]' : 'py-3 text-sm'}`}
        />
        <button
          type="submit"
          className="absolute right-1.5 rounded-full bg-crimson-600 px-5 py-2 text-xs font-extrabold uppercase tracking-wide text-white
                     transition-colors hover:bg-crimson-700"
        >
          Search
        </button>
      </form>

      {open && results.length > 0 && (
        <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-50 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-lift animate-fade-in">
          <p className="border-b border-navy-50 bg-navy-50/60 px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-navy-500">
            {results.length} matching product{results.length > 1 ? 's' : ''}
          </p>
          <ul className="max-h-[22rem] overflow-y-auto">
            {results.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/product/${p.slug}`}
                  onClick={() => { setOpen(false); setQ(''); onNavigate?.(); }}
                  className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-navy-50"
                >
                  <img src={p.image} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-lg bg-navy-50 object-contain p-1" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-navy-950">{p.shortName}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-navy-400">{p.categoryName}</span>
                  </span>
                  <span className="text-sm font-extrabold text-crimson-600">{cedi(p.price)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <button
            onClick={submit}
            className="flex w-full items-center justify-center gap-2 border-t border-navy-50 bg-navy-50/50 py-2.5 text-xs font-extrabold uppercase tracking-wider text-navy-700 transition-colors hover:bg-navy-100"
          >
            See all results <Icon name="arrowRight" className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
