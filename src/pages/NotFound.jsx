import { Link } from 'react-router-dom';
import { categories } from '../data/catalog';
import Icon from '../components/Icon';
import useDocumentTitle from '../lib/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle("Page not found — Kiyan's Shop");
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="absolute inset-0 bg-split-gradient opacity-95" />
      <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-royal-500/25 blur-3xl" />
      <div className="shell relative text-center">
        <p className="font-display text-[5rem] font-extrabold leading-none text-white/20 sm:text-[7rem]">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          We couldn&rsquo;t find that page
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] font-medium text-navy-100">
          The page may have moved or the product is no longer listed. Let&rsquo;s get you back to shopping.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary px-7 py-3.5">Back to Home <Icon name="arrowRight" className="h-4 w-4" /></Link>
          <Link to="/categories" className="btn-outline px-7 py-3.5">Shop All Categories</Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[12px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
