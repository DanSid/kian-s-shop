import { Link } from 'react-router-dom';
import { categories, heroSlides, products } from '../data/catalog';
import { interleaveByCategory, shoppable } from '../lib/curate';
import CategoryCard from '../components/CategoryCard';
import Icon from '../components/Icon';
import Newsletter from '../components/Newsletter';
import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import ProductMontage from '../components/ProductMontage';
import SectionHeading from '../components/SectionHeading';

export default function Categories() {
  const trending = interleaveByCategory(shoppable(products).filter((p) => p.featured)).slice(0, 8);

  return (
    <>
      <PageHero
        eyebrow="Shop by Category"
        title="Find Everything You Need, All in One Place"
        text="Seven shopping categories plus our Best Deals aisle — browse the full Kiyan's Shop range and jump straight to what you came for."
        crumbs={[{ label: 'All Categories' }]}
        art={<ProductMontage products={interleaveByCategory(shoppable(products).filter((p) => p.featured))} />}
        stats={[
          { value: categories.length, label: 'Categories' },
          { value: `${products.length}+`, label: 'Products' },
          { value: '12', label: 'Branches' },
          { value: '₵500+', label: 'Free delivery' },
        ]}
      />

      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Product Categories"
            title="Browse Every Aisle"
            text="Each category is stocked with products sourced locally and internationally, selected for quality and value."
          />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {categories.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* quick jump strip */}
      <section className="pb-4">
        <div className="shell">
          <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
            <span className="mr-1 text-[12px] font-extrabold uppercase tracking-wider text-navy-500">Quick jump:</span>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`rounded-full border-2 px-4 py-2 text-[12.5px] font-extrabold transition-all
                  ${c.accent === 'red'
                    ? 'border-crimson-200 bg-white text-crimson-700 hover:border-crimson-600 hover:bg-crimson-600 hover:text-white'
                    : 'border-navy-200 bg-white text-navy-800 hover:border-navy-700 hover:bg-navy-700 hover:text-white'}`}
              >
                {c.name} <span className="opacity-60">({c.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* the promo creatives shown whole, at their native proportions */}
      <section className="section">
        <div className="shell">
          <SectionHeading
            eyebrow="Live Promotions"
            title="Current Offers In Store"
            text="Running now across our branches and online — tap a promotion to shop the range."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {heroSlides.map((s, i) => (
              <Link
                key={s.image + i}
                to={s.primary.to}
                className="group animate-fade-up overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="block aspect-[15/4] overflow-hidden bg-navy-50">
                  <img src={s.image} alt={s.eyebrow} loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
                </span>
                <span className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="min-w-0">
                    <span className="block text-[10.5px] font-extrabold uppercase tracking-[.16em] text-crimson-600">{s.eyebrow}</span>
                    <span className="mt-1 block truncate font-display text-[15px] font-extrabold text-navy-950">{s.title}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-navy-50 px-4 py-2 text-[11.5px] font-extrabold uppercase tracking-wide text-navy-800 transition-colors group-hover:bg-crimson-600 group-hover:text-white">
                    {s.primary.label} <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0">
        <div className="shell">
          <SectionHeading
            eyebrow="Trending Now"
            title="Popular Across All Categories"
            text="A cross-section of what customers are adding to their carts this week."
            action={{ label: 'View Best Deals', to: '/category/best-deals' }}
          />
          <ProductGrid products={trending} />
        </div>
      </section>

      <section className="pb-14 sm:pb-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-7 sm:p-11">
            <span className="absolute -right-14 -top-14 h-52 w-52 rounded-full bg-crimson-600/30" />
            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  Can&rsquo;t find what you&rsquo;re looking for?
                </h2>
                <p className="mt-3 text-[15px] font-medium text-navy-100">
                  Our team sources products locally and internationally. Tell us what you need and we&rsquo;ll help you find it.
                </p>
              </div>
              <Link to="/contact" className="btn-primary shrink-0 px-7 py-3.5">
                Send us a request <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
