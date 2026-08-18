import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories, products } from '../data/catalog';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import useDocumentTitle from '../lib/useDocumentTitle';

export default function Search() {
  const [params] = useSearchParams();
  const q = (params.get('q') || '').trim();

  useDocumentTitle(q ? `Search: ${q} — Kiyan's Shop` : "Search — Kiyan's Shop");

  const results = useMemo(() => {
    if (!q) return [];
    const terms = q.toLowerCase().split(/\s+/);
    return products
      .map((p) => {
        const haystack = `${p.name} ${p.brand} ${p.categoryName}`.toLowerCase();
        const score = terms.reduce((s, t) => s + (haystack.includes(t) ? 1 : 0), 0);
        return { p, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.p.price - b.p.price)
      .map((r) => r.p);
  }, [q]);

  return (
    <>
      <PageHero
        eyebrow="Search Results"
        title={q ? `Results for “${q}”` : 'Search Kiyan’s Shop'}
        text={q
          ? `${results.length} product${results.length === 1 ? '' : 's'} matched your search across all categories.`
          : 'Use the search bar above to find products across every category.'}
        crumbs={[{ label: 'Search' }]}
      />
      <section className="section">
        <div className="shell">
          {results.length > 0 ? (
            <ProductGrid products={results} />
          ) : (
            <div className="rounded-3xl border-2 border-dashed border-navy-200 bg-navy-50/40 py-16 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white text-navy-300 shadow-card">
                <Icon name="search" className="h-8 w-8" />
              </span>
              <p className="mt-5 font-display text-xl font-extrabold text-navy-950">Nothing found{q ? ` for “${q}”` : ''}</p>
              <p className="mx-auto mt-2 max-w-md text-sm font-medium text-navy-500">
                Try a different spelling, a broader term, or browse a category below.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/category/${c.slug}`} className="rounded-full border-2 border-navy-200 bg-white px-4 py-2 text-[12.5px] font-extrabold text-navy-800 transition-all hover:border-crimson-600 hover:bg-crimson-600 hover:text-white">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
