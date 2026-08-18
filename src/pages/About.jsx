import { Link } from 'react-router-dom';
import { categories, products } from '../data/catalog';
import Icon from '../components/Icon';
import Newsletter from '../components/Newsletter';
import { interleaveByCategory, shoppable } from '../lib/curate';
import PageHero from '../components/PageHero';
import ProductMontage from '../components/ProductMontage';
import SectionHeading from '../components/SectionHeading';
import WhyChooseUs from '../components/WhyChooseUs';

const PROMISES = [
  { icon: 'headset', title: 'Great Service With a Smile', text: 'Customer satisfaction is at the heart of everything we do. Our team is committed to providing friendly, professional and helpful service throughout your shopping journey.' },
  { icon: 'tag', title: 'Unbeatable Value for Money', text: 'We work to provide competitive prices, exciting promotions and exceptional deals to help our customers get more value from every purchase.' },
  { icon: 'shield', title: 'Quality You Can Trust', text: 'We carefully select products from reliable suppliers and brands to give our customers confidence in every purchase.' },
  { icon: 'store', title: 'Everything Under One Roof', text: 'From electronics and furniture to groceries, books, lighting and fitness products, we give customers access to a wide variety of products from one convenient destination.' },
  { icon: 'spark', title: 'Fast & Convenient Shopping', text: 'Our online platform allows customers to browse, compare and purchase products conveniently from wherever they are.' },
  { icon: 'truck', title: 'Reliable Delivery', text: 'We are committed to getting your purchases to you safely and on time, making online shopping more convenient and dependable.' },
];

const BRANCHES = [
  { city: 'Accra', count: 4, note: 'Including our Dzorwulu flagship' },
  { city: 'Kumasi', count: 2, note: 'Serving the Ashanti Region' },
  { city: 'Takoradi', count: 3, note: 'Western Region coverage' },
  { city: 'Other regions', count: 3, note: 'Growing across the country' },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Kiyan’s Shop"
        title="More Than a Shop. A Better Way to Shop."
        text="Kiyan's Shop combines convenience, variety, quality and value to give customers across Ghana a better shopping experience."
        crumbs={[{ label: 'About Us' }]}
        art={<ProductMontage products={interleaveByCategory(shoppable(products).filter((p) => p.featured)).slice(3, 7)} />}
      >
        <a href="#our-story" className="btn-primary px-7 py-3.5">
          Discover Our Story <Icon name="arrowRight" className="h-4 w-4" />
        </a>
      </PageHero>

      {/* intro */}
      <section className="section">
        <div className="shell grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <span className="eyebrow"><span className="h-[2px] w-6 rounded-full bg-current" /> Everything You Need, All in One Place</span>
            <h2 className="mt-3 h-section">A Modern Retail &amp; E-commerce Destination</h2>
            <div className="mt-5 space-y-4 text-[15px] font-medium leading-relaxed text-navy-600">
              <p>
                Kiyan&rsquo;s Shop is a modern retail and e-commerce destination established on{' '}
                <strong className="font-extrabold text-navy-950">18th August 2026</strong> in Dzorwulu, Accra, Ghana.
                Founded by <strong className="font-extrabold text-navy-950">Mr. Kiyan</strong>, the business was created
                with one clear purpose: to make shopping easier, faster, more convenient and more enjoyable for
                customers across Ghana.
              </p>
              <p>
                We understand that today&rsquo;s customers want more than just products. They want quality, convenience,
                value, variety and dependable service. That is why we bring together a wide selection of everyday
                essentials, electronics, home products, furniture, books, sports equipment and much more under one
                trusted shopping platform.
              </p>
              <p>
                Whether you are shopping from the comfort of your home or visiting one of our physical branches, our
                goal is to provide you with a seamless shopping experience — from product discovery to purchase and delivery.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { v: '2026', l: 'Established' },
                { v: '12', l: 'Branches' },
                { v: categories.length, l: 'Categories' },
                { v: `${products.length}+`, l: 'Products' },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border border-navy-100 bg-navy-50/50 px-4 py-4">
                  <dd className="font-display text-2xl font-extrabold leading-none text-navy-950">{s.v}</dd>
                  <dt className="mt-1.5 text-[11px] font-extrabold uppercase tracking-wider text-navy-500">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-3 self-start">
            {interleaveByCategory(shoppable(products).filter((p) => p.featured)).slice(0, 4).map((p, i) => (
              <Link
                key={p.id}
                to={`/product/${p.slug}`}
                className={`group overflow-hidden rounded-2xl border border-navy-100 bg-white p-4 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift ${i % 3 === 0 ? 'row-span-1' : ''}`}
              >
                <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                <p className="mt-2 line-clamp-1 text-[12px] font-extrabold uppercase tracking-wide text-navy-400">{p.brand}</p>
                <p className="line-clamp-2 text-[13px] font-bold leading-snug text-navy-950">{p.shortName}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* our story */}
      <section id="our-story" className="section bg-navy-50/60">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Our Story"
            title="Bridging Traditional Retail and Modern E-commerce"
            text="Kiyan's Shop was established with a vision to help bridge the gap between traditional retail and modern e-commerce in Ghana."
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { icon: 'search', title: 'No more shop-to-shop searching', text: 'We believe customers should be able to find the products they need without moving from shop to shop or spending unnecessary time searching.' },
              { icon: 'package', title: 'Local and international sourcing', text: 'By sourcing products locally and internationally, we provide a diverse range of products at competitive prices while maintaining our commitment to quality.' },
              { icon: 'refresh', title: 'Always improving', text: 'As customer expectations evolve, we continue to improve our services, technology, product selection and delivery experience for modern shoppers.' },
            ].map((c, i) => (
              <div key={c.title} className="animate-fade-up rounded-2xl border border-navy-100 bg-white p-6 shadow-card" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white shadow-card">
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-extrabold leading-snug text-navy-950">{c.title}</h3>
                <p className="mt-2.5 text-[14px] font-medium leading-relaxed text-navy-500">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* mission & vision */}
      <section className="section">
        <div className="shell grid gap-4 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-7 text-white sm:p-10">
            <span className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
            <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
              <Icon name="spark" className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 font-display text-2xl font-extrabold sm:text-3xl">Our Mission</h2>
            <p className="relative mt-4 text-[15px] font-medium leading-relaxed text-navy-100">
              To make everyday shopping simple, affordable and convenient by providing customers with quality products,
              excellent service, competitive prices and reliable delivery.
            </p>
            <p className="relative mt-4 text-[15px] font-medium leading-relaxed text-navy-100">
              We aim to become a trusted shopping destination where customers can confidently find everything they need
              in one place.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-deal-gradient p-7 text-white sm:p-10">
            <span className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-white/10" />
            <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
              <Icon name="eye" className="h-7 w-7" />
            </span>
            <h2 className="relative mt-6 font-display text-2xl font-extrabold sm:text-3xl">Our Vision</h2>
            <p className="relative mt-4 text-[15px] font-medium leading-relaxed text-white/90">
              To become one of Ghana&rsquo;s most trusted and accessible retail and e-commerce brands, connecting
              customers with quality products from Ghana and around the world.
            </p>
            <p className="relative mt-4 text-[15px] font-medium leading-relaxed text-white/90">
              We aspire to continuously improve the shopping experience by embracing technology, expanding our product
              range and bringing our services closer to communities across the country.
            </p>
          </div>
        </div>
      </section>

      {/* why shop with us */}
      <section className="section pt-0">
        <div className="shell">
          <SectionHeading
            align="center"
            eyebrow="Why Shop With Kiyan’s Shop?"
            title="Six Reasons Customers Keep Coming Back"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROMISES.map((p, i) => (
              <div
                key={p.title}
                className="group animate-fade-up rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-crimson-200 hover:shadow-lift"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700 transition-colors group-hover:bg-crimson-600 group-hover:text-white">
                    <Icon name={p.icon} className="h-[22px] w-[22px]" />
                  </span>
                  <h3 className="font-display text-base font-extrabold leading-snug text-navy-950">{p.title}</h3>
                </div>
                <p className="mt-3.5 text-[14px] font-medium leading-relaxed text-navy-500">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* presence */}
      <section className="relative overflow-hidden bg-navy-950 py-14 sm:py-20">
        <div className="absolute inset-0 bg-split-gradient opacity-95" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-crimson-600/25 blur-3xl" />
        <div className="shell relative">
          <SectionHeading
            light
            eyebrow="Our Growing Presence Across Ghana"
            title="12 Branches, One Trusted Shop"
            text="Kiyan's Shop is steadily expanding its presence to make quality shopping more accessible to customers throughout Ghana. Our physical stores work together with our online platform to provide greater convenience, accessibility and choice."
            action={{ label: 'Find a Store', to: '/contact' }}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRANCHES.map((b, i) => (
              <div
                key={b.city}
                className="animate-fade-up rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-colors hover:bg-white/15"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-crimson-300">
                  <Icon name="store" className="h-[22px] w-[22px]" />
                </span>
                <p className="mt-5 font-display text-4xl font-extrabold leading-none text-white">{b.count}</p>
                <p className="mt-2 text-[12px] font-extrabold uppercase tracking-wider text-navy-200">
                  {b.count === 1 ? 'Branch in' : 'Branches in'} {b.city}
                </p>
                <p className="mt-2 text-[13px] font-medium text-navy-100/80">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* commitment */}
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-8 rounded-3xl border border-navy-100 bg-navy-50/60 p-7 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="eyebrow"><span className="h-[2px] w-6 rounded-full bg-current" /> Our Commitment to Customers</span>
              <h2 className="mt-3 h-section">Our Customers Are the Reason We Exist</h2>
              <div className="mt-5 space-y-4 text-[15px] font-medium leading-relaxed text-navy-600">
                <p>
                  Through perseverance, dedication and continuous improvement, we strive to understand the changing
                  needs of shoppers and provide solutions that make their lives easier.
                </p>
                <p>
                  As lifestyles, technology and consumer expectations continue to change, we remain committed to
                  improving our stores, expanding our product selection and strengthening our online shopping and
                  delivery services.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/categories" className="btn-primary px-7 py-3.5">Start Shopping <Icon name="arrowRight" className="h-4 w-4" /></Link>
                <Link to="/contact" className="btn-ghost px-7 py-3.5">Contact Our Team</Link>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-7 shadow-card">
              <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-crimson-600">Our promise is simple</p>
              <ul className="mt-5 space-y-3">
                {['Better products.', 'Better prices.', 'Better convenience.', 'Better shopping.'].map((t, i) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[12px] font-extrabold text-white ${i % 2 ? 'bg-crimson-600' : 'bg-navy-700'}`}>
                      {i + 1}
                    </span>
                    <span className="font-display text-xl font-extrabold text-navy-950">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
