import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { categories } from '../data/catalog';
import { useShop } from '../context/ShopContext';
import Icon from './Icon';
import Logo from './Logo';
import SearchBar from './SearchBar';

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'All Categories', to: '/categories', mega: true },
  { label: 'Best Deals', to: '/category/best-deals', accent: true },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

const TICKER = [
  'Free delivery on orders over ₵500',
  '12 branches across Ghana',
  'Same-day dispatch in Accra',
  'Secure checkout, every time',
  '30-day easy returns',
];

const CAT_ICON = {
  lighting: 'spark',
  books: 'leaf',
  'mobiles-electronics': 'package',
  'home-appliances': 'store',
  supermarket: 'cart',
  'sports-fitness': 'shield',
  furniture: 'grid',
  'best-deals': 'tag',
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { count, setCartOpen, wishlist } = useShop();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* announcement ticker */}
      <div className="relative overflow-hidden bg-split-gradient text-white">
        <div className="shell flex h-9 items-center justify-between gap-6 text-[11px] font-bold tracking-wide">
          <div className="flex min-w-0 flex-1 items-center overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap sm:animate-none sm:gap-6">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className={`flex items-center gap-1.5 ${i > 2 ? 'sm:hidden' : ''}`}>
                  <Icon name="check" className="h-3.5 w-3.5 text-crimson-300" strokeWidth={3} />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <a href="tel:+233302123456" className="flex items-center gap-1.5 transition-opacity hover:opacity-80">
              <Icon name="phone" className="h-3.5 w-3.5" /> +233 30 212 3456
            </a>
            <span className="h-3 w-px bg-white/30" />
            <Link to="/contact" className="transition-opacity hover:opacity-80">Help Centre</Link>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur-md transition-all duration-300
          ${scrolled ? 'border-navy-100 shadow-[0_10px_30px_-24px_rgba(13,27,87,.5)]' : 'border-transparent'}`}
      >
        {/* main bar */}
        <div className="shell flex items-center gap-4 py-3 lg:gap-8">
          <button
            onClick={() => setMobileOpen(true)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-navy-100 text-navy-800 transition-colors hover:border-navy-700 lg:hidden"
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>

          <Logo />

          <div className="hidden min-w-0 flex-1 lg:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <Link
              to="/contact"
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-navy-50 xl:flex"
            >
              <Icon name="headset" className="h-6 w-6 text-navy-700" />
              <span className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-navy-400">Support</span>
                <span className="block text-xs font-extrabold text-navy-950">Talk to us</span>
              </span>
            </Link>

            <button
              className="relative hidden h-11 w-11 place-items-center rounded-xl text-navy-800 transition-colors hover:bg-navy-50 sm:grid"
              aria-label={`Wishlist, ${wishlist.length} items`}
              onClick={() => setCartOpen(true)}
            >
              <Icon name="heart" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-navy-700 px-1 text-[10px] font-extrabold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="group relative flex items-center gap-2.5 rounded-full bg-brand-gradient py-2 pl-3 pr-4 text-white shadow-lift transition-transform hover:scale-[1.03]"
              aria-label={`Open cart, ${count} items`}
            >
              <span className="relative grid h-7 w-7 place-items-center">
                <Icon name="cart" className="h-[22px] w-[22px]" />
                <span className="absolute -right-1.5 -top-1.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-crimson-600 px-1 text-[10px] font-extrabold leading-none text-white ring-2 ring-white">
                  {count}
                </span>
              </span>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-navy-200">Your cart</span>
                <span className="block text-xs font-extrabold">View items</span>
              </span>
            </button>
          </div>
        </div>

        {/* mobile search */}
        <div className="shell pb-3 lg:hidden">
          <SearchBar />
        </div>

        {/* desktop nav */}
        <nav className="hidden border-t border-navy-50 lg:block" onMouseLeave={() => setMegaOpen(false)}>
          <div className="shell flex items-center gap-1">
            {NAV.map((item) => (
              <div key={item.to} className="relative" onMouseEnter={() => setMegaOpen(!!item.mega)}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-4 py-3.5 text-[13px] font-extrabold uppercase tracking-wide transition-colors
                     ${item.accent ? 'text-crimson-600 hover:text-crimson-700' : isActive ? 'text-navy-700' : 'text-navy-900 hover:text-navy-600'}`
                  }
                >
                  {item.accent && <Icon name="tag" className="h-4 w-4" />}
                  {item.label}
                  {item.mega && <Icon name="chevronDown" className="h-3.5 w-3.5" strokeWidth={3} />}
                </NavLink>
                {/* active underline */}
                <span
                  className={`pointer-events-none absolute inset-x-3 bottom-0 h-[3px] rounded-t-full transition-transform duration-300
                    ${pathname === item.to ? 'scale-x-100 bg-crimson-600' : 'scale-x-0 bg-navy-700'}`}
                />
              </div>
            ))}

            <div className="ml-auto flex items-center gap-5 text-[12px] font-bold text-navy-500">
              <span className="flex items-center gap-1.5"><Icon name="truck" className="h-4 w-4 text-navy-700" /> Nationwide delivery</span>
              <span className="flex items-center gap-1.5"><Icon name="store" className="h-4 w-4 text-crimson-600" /> 12 branches</span>
            </div>
          </div>

          {/* mega menu */}
          <div
            className={`absolute left-0 right-0 top-full origin-top border-b border-navy-100 bg-white shadow-lift transition-all duration-200
              ${megaOpen ? 'pointer-events-auto visible scale-y-100 opacity-100' : 'pointer-events-none invisible scale-y-95 opacity-0'}`}
          >
            <div className="shell grid grid-cols-4 gap-2 py-6">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50"
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white transition-transform group-hover:scale-110
                      ${c.accent === 'red' ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}
                  >
                    <Icon name={CAT_ICON[c.slug] || 'grid'} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-navy-950 group-hover:text-navy-700">{c.name}</span>
                    <span className="mt-0.5 block text-xs font-medium leading-snug text-navy-400">
                      {c.count} product{c.count === 1 ? '' : 's'} · {c.tagline}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          className={`absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-white transition-transform duration-300
            ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
            <Logo />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-xl border-2 border-navy-100 text-navy-800">
              <Icon name="close" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 py-5">
            <ul className="space-y-1">
              {NAV.filter((n) => !n.mega).map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-extrabold uppercase tracking-wide transition-colors
                       ${isActive ? 'bg-navy-50 text-navy-700' : item.accent ? 'text-crimson-600' : 'text-navy-900'}`
                    }
                  >
                    {item.label} <Icon name="chevronRight" className="h-4 w-4" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <p className="mt-6 px-4 text-[11px] font-extrabold uppercase tracking-[.18em] text-navy-400">Shop by category</p>
            <ul className="mt-2 space-y-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/category/${c.slug}`} className="flex items-center gap-3 rounded-xl px-4 py-2.5 transition-colors hover:bg-navy-50">
                    <span className={`grid h-9 w-9 place-items-center rounded-lg text-white ${c.accent === 'red' ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}>
                      <Icon name={CAT_ICON[c.slug] || 'grid'} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="text-sm font-bold text-navy-950">{c.name}</span>
                    <span className="ml-auto text-xs font-bold text-navy-400">{c.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-navy-100 p-5">
            <Link to="/contact" className="btn-primary w-full">
              <Icon name="headset" className="h-4 w-4" /> Contact Support
            </Link>
            <p className="mt-3 text-center text-xs font-semibold text-navy-400">Dzorwulu, Accra · +233 30 212 3456</p>
          </div>
        </div>
      </div>
    </>
  );
}
