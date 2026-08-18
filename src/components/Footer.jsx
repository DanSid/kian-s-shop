import { Link } from 'react-router-dom';
import { categories } from '../data/catalog';
import Icon from './Icon';
import Logo from './Logo';

const HELP = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Shop All Categories', to: '/categories' },
  { label: 'Best Deals', to: '/category/best-deals' },
];

const SERVICE = [
  'Delivery Information',
  'Returns & Refunds',
  'Payment Options',
  'Track Your Order',
  'Terms & Conditions',
  'Privacy Policy',
];

const PAYMENTS = ['MTN MoMo', 'Telecel Cash', 'Visa', 'Mastercard', 'Cash on Delivery'];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-200">
      <div className="absolute inset-x-0 top-0 h-1 bg-split-gradient" />
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-royal-700/20 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-crimson-800/20 blur-3xl" />

      {/* trust strip */}
      <div className="relative border-b border-white/10">
        <div className="shell grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: 'truck', title: 'Reliable Delivery', text: 'Safely, and on time' },
            { icon: 'shield', title: 'Secure Shopping', text: 'Trusted online platform' },
            { icon: 'refresh', title: '30-Day Returns', text: 'Simple and hassle-free' },
            { icon: 'headset', title: 'Friendly Support', text: 'Service with a smile' },
          ].map((t) => (
            <div key={t.title} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-crimson-400">
                <Icon name={t.icon} className="h-[22px] w-[22px]" />
              </span>
              <span>
                <span className="block text-[13px] font-extrabold text-white">{t.title}</span>
                <span className="block text-[12px] font-medium text-navy-300">{t.text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="shell relative grid gap-10 py-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-navy-300">
            A modern retail and e-commerce destination founded by Mr. Kiyan in Dzorwulu, Accra — bringing quality
            products, honest prices and dependable service to shoppers across Ghana.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm font-medium">
            <li className="flex items-start gap-2.5">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-400" />
              <span>Dzorwulu, Accra, Ghana</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-400" />
              <a href="tel:+233302123456" className="transition-colors hover:text-white">+233 30 212 3456</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-400" />
              <a href="mailto:hello@kiyansshop.com" className="transition-colors hover:text-white">hello@kiyansshop.com</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-400" />
              <span>Mon – Sat: 8:00am – 8:00pm · Sun: 11:00am – 6:00pm</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {['facebook', 'instagram', 'x', 'whatsapp'].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                onClick={(e) => e.preventDefault()}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-navy-200 transition-all hover:border-crimson-500 hover:bg-crimson-600 hover:text-white"
              >
                <Icon name={s} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-[.16em] text-white">Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="group inline-flex items-center gap-2 transition-colors hover:text-white">
                  <span className="h-1 w-1 rounded-full bg-crimson-500 transition-all group-hover:w-3" />
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-[.16em] text-white">Kiyan&rsquo;s Shop</h3>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            {HELP.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="group inline-flex items-center gap-2 transition-colors hover:text-white">
                  <span className="h-1 w-1 rounded-full bg-royal-400 transition-all group-hover:w-3" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-display text-sm font-extrabold uppercase tracking-[.16em] text-white">Customer Service</h3>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            {SERVICE.map((l) => (
              <li key={l}>
                <Link to="/contact" className="transition-colors hover:text-white">{l}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-[.16em] text-white">Our Branches</h3>
          <div className="mt-4 space-y-3">
            {[
              { city: 'Accra', count: 4 },
              { city: 'Kumasi', count: 2 },
              { city: 'Takoradi', count: 3 },
              { city: 'Other regions', count: 3 },
            ].map((b) => (
              <div key={b.city} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2.5">
                <span className="flex items-center gap-2 text-sm font-bold text-white">
                  <Icon name="store" className="h-4 w-4 text-crimson-400" /> {b.city}
                </span>
                <span className="text-xs font-extrabold text-navy-300">{b.count} {b.count === 1 ? 'branch' : 'branches'}</span>
              </div>
            ))}
          </div>
          <h3 className="mt-7 font-display text-sm font-extrabold uppercase tracking-[.16em] text-white">We Accept</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {PAYMENTS.map((p) => (
              <li key={p} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-extrabold text-navy-200">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-semibold text-navy-400">
            © {new Date().getFullYear()} Kiyan&rsquo;s Shop. All rights reserved. Established 18th August 2026, Dzorwulu, Accra.
          </p>
          <p className="text-xs font-semibold text-navy-400">
            Better products. Better prices. <span className="text-crimson-400">Better shopping.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
