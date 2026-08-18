import Icon from './Icon';
import SectionHeading from './SectionHeading';

const REASONS = [
  { icon: 'grid', title: 'Wide Product Selection', text: 'Thousands of products across multiple categories.', accent: 'blue' },
  { icon: 'tag', title: 'Competitive Prices', text: 'Great value without compromising on quality.', accent: 'red' },
  { icon: 'shield', title: 'Secure Shopping', text: 'Shop confidently through our trusted online platform.', accent: 'blue' },
  { icon: 'truck', title: 'Fast Delivery', text: 'Convenient delivery designed around your lifestyle.', accent: 'red' },
  { icon: 'check', title: 'Quality Products', text: 'Products carefully selected from trusted suppliers.', accent: 'blue' },
  { icon: 'headset', title: 'Customer Support', text: 'Friendly assistance whenever you need us.', accent: 'red' },
];

export default function WhyChooseUs() {
  return (
    <section className="section bg-navy-50/60">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="Why Choose Us"
          title="Shopping Made Better"
          text="Every part of the Kiyan's Shop experience is built around making your shopping simpler, safer and better value."
        />
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <div
              key={r.title}
              className="group relative animate-fade-up overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150
                  ${r.accent === 'red' ? 'bg-crimson-600' : 'bg-navy-700'}`}
              />
              <span
                className={`relative grid h-12 w-12 place-items-center rounded-xl text-white shadow-card transition-transform duration-300 group-hover:scale-110
                  ${r.accent === 'red' ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}
              >
                <Icon name={r.icon} className="h-6 w-6" />
              </span>
              <h3 className="relative mt-5 font-display text-lg font-extrabold text-navy-950">{r.title}</h3>
              <p className="relative mt-2 text-sm font-medium leading-relaxed text-navy-500">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
