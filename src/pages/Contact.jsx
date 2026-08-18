import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/catalog';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';

const SUBJECTS = [
  'General enquiry',
  'Product availability',
  'Order & delivery',
  'Returns & refunds',
  'Bulk / corporate order',
  'Partner or supply with us',
  'Feedback & complaints',
];

const CONTACTS = [
  { icon: 'pin', title: 'Visit our flagship', lines: ['Kiyan’s Shop, Dzorwulu', 'Accra, Ghana'], accent: 'blue' },
  { icon: 'phone', title: 'Call us', lines: ['+233 30 212 3456', '+233 55 987 6543'], accent: 'red', href: 'tel:+233302123456' },
  { icon: 'mail', title: 'Email us', lines: ['hello@kiyansshop.com', 'support@kiyansshop.com'], accent: 'blue', href: 'mailto:hello@kiyansshop.com' },
  { icon: 'clock', title: 'Opening hours', lines: ['Mon – Sat: 8:00am – 8:00pm', 'Sunday: 11:00am – 6:00pm'], accent: 'red' },
];

const BRANCHES = [
  { city: 'Accra', areas: ['Dzorwulu (Flagship)', 'Osu Oxford Street', 'Achimota Mall', 'Spintex Road'] },
  { city: 'Kumasi', areas: ['Adum Central', 'Asokwa'] },
  { city: 'Takoradi', areas: ['Market Circle', 'Airport Ridge', 'Effia Nkwanta'] },
  { city: 'Other regions', areas: ['Tamale Central', 'Cape Coast', 'Ho Municipal'] },
];

const FAQS = [
  { q: 'How long does delivery take?', a: 'Accra and Tema deliveries arrive within 24 hours. Kumasi and Takoradi take 48 hours, and other regions 48–72 hours. Delivery is free on orders over ₵500.' },
  { q: 'Which payment methods do you accept?', a: 'We accept MTN MoMo, Telecel Cash, Visa and Mastercard, as well as cash on delivery in selected areas.' },
  { q: 'Can I return a product?', a: 'Yes. Products can be returned within 30 days of delivery in their original packaging for an exchange or refund.' },
  { q: 'Do you handle bulk or corporate orders?', a: 'We do. Select “Bulk / corporate order” in the form and our team will prepare a tailored quotation for you.' },
];

const emptyForm = { name: '', email: '', phone: '', subject: SUBJECTS[0], order: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => (err[key] ? { ...err, [key]: undefined } : err));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (form.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    if (form.message.trim().length < 12) next.message = 'Please give us a little more detail (at least 12 characters).';
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      const first = document.querySelector('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We’re Here to Help You Shop Better"
        text="Questions about a product, an order or a delivery? Our team is ready to assist — send us a message and we'll get back to you within one working day."
        theme="red"
        crumbs={[{ label: 'Contact Us' }]}
        stats={[
          { value: '< 24h', label: 'Response time' },
          { value: '12', label: 'Branches' },
          { value: '7 days', label: 'Open weekly' },
          { value: '100%', label: 'Human support' },
        ]}
      />

      {/* contact cards */}
      <section className="py-10 sm:py-14">
        <div className="shell grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACTS.map((c, i) => {
            const Wrapper = c.href ? 'a' : 'div';
            return (
              <Wrapper
                key={c.title}
                {...(c.href ? { href: c.href } : {})}
                className="group animate-fade-up rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-xl text-white shadow-card transition-transform duration-300 group-hover:scale-110
                    ${c.accent === 'red' ? 'bg-deal-gradient' : 'bg-brand-gradient'}`}
                >
                  <Icon name={c.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-base font-extrabold text-navy-950">{c.title}</h2>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 text-[13.5px] font-semibold text-navy-500">{l}</p>
                ))}
              </Wrapper>
            );
          })}
        </div>
      </section>

      {/* form + info */}
      <section className="pb-14 sm:pb-20">
        <div className="shell grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          {/* form */}
          <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-9">
            {sent ? (
              <div className="flex flex-col items-center py-10 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lift">
                  <Icon name="check" className="h-8 w-8" strokeWidth={3} />
                </span>
                <h2 className="mt-6 font-display text-2xl font-extrabold text-navy-950">Message received — thank you!</h2>
                <p className="mt-3 max-w-md text-[15px] font-medium leading-relaxed text-navy-500">
                  A member of the Kiyan&rsquo;s Shop team will get back to you within one working day. For urgent matters,
                  call us on <a href="tel:+233302123456" className="font-bold text-crimson-600 hover:underline">+233 30 212 3456</a>.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <button onClick={() => setSent(false)} className="btn-ghost px-6 py-3">Send another message</button>
                  <Link to="/categories" className="btn-primary px-6 py-3">
                    Continue shopping <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <span className="eyebrow"><span className="h-[2px] w-6 rounded-full bg-current" /> Send a message</span>
                <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-navy-950 sm:text-3xl">
                  How can we help you today?
                </h2>
                <p className="mt-2.5 text-[14.5px] font-medium text-navy-500">
                  Fill in the form and our customer care team will be in touch. Fields marked * are required.
                </p>

                <form onSubmit={submit} noValidate className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                        Full name *
                      </label>
                      <input
                        id="name" type="text" value={form.name} onChange={set('name')}
                        aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined}
                        placeholder="e.g. Ama Mensah"
                        className={`field ${errors.name ? 'field-error' : ''}`}
                      />
                      {errors.name && <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-[12px] font-bold text-crimson-600"><Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} />{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                        Email address *
                      </label>
                      <input
                        id="email" type="email" value={form.email} onChange={set('email')}
                        aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="you@example.com"
                        className={`field ${errors.email ? 'field-error' : ''}`}
                      />
                      {errors.email && <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-[12px] font-bold text-crimson-600"><Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} />{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                        Phone number
                      </label>
                      <input
                        id="phone" type="tel" value={form.phone} onChange={set('phone')}
                        aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'err-phone' : undefined}
                        placeholder="+233 ..."
                        className={`field ${errors.phone ? 'field-error' : ''}`}
                      />
                      {errors.phone && <p id="err-phone" className="mt-1.5 flex items-center gap-1.5 text-[12px] font-bold text-crimson-600"><Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} />{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="subject" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                        What is this about? *
                      </label>
                      <select id="subject" value={form.subject} onChange={set('subject')} className="field cursor-pointer">
                        {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="order" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                      Order number <span className="font-bold normal-case tracking-normal text-navy-400">(if your message is about an order)</span>
                    </label>
                    <input id="order" type="text" value={form.order} onChange={set('order')} placeholder="KS-000000" className="field" />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block text-[11.5px] font-extrabold uppercase tracking-[.14em] text-navy-600">
                      Your message *
                    </label>
                    <textarea
                      id="message" rows={5} value={form.message} onChange={set('message')}
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined}
                      placeholder="Tell us what you need and we’ll take it from there..."
                      className={`field resize-y ${errors.message ? 'field-error' : ''}`}
                    />
                    {errors.message && <p id="err-message" className="mt-1.5 flex items-center gap-1.5 text-[12px] font-bold text-crimson-600"><Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} />{errors.message}</p>}
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-center gap-2 text-[12px] font-semibold text-navy-400">
                      <Icon name="shield" className="h-4 w-4 text-navy-600" />
                      Your details stay private and are only used to answer your enquiry.
                    </p>
                    <button type="submit" className="btn-primary shrink-0 px-8 py-3.5">
                      Send message <Icon name="send" className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* side info */}
          <div className="space-y-4">
            <div className="rounded-3xl bg-brand-gradient p-6 text-white sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15 backdrop-blur-sm">
                <Icon name="headset" className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-extrabold leading-snug">Prefer to talk to someone?</h3>
              <p className="mt-2.5 text-[14px] font-medium text-navy-100">
                Our customer care team is available seven days a week — call or message us and we&rsquo;ll help right away.
              </p>
              <div className="mt-5 space-y-2.5">
                <a href="tel:+233302123456" className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold transition-colors hover:bg-white/20">
                  <Icon name="phone" className="h-[18px] w-[18px] text-crimson-300" /> +233 30 212 3456
                </a>
                <a href="https://wa.me/233559876543" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold transition-colors hover:bg-white/20">
                  <Icon name="whatsapp" className="h-[18px] w-[18px] text-crimson-300" /> Chat on WhatsApp
                </a>
                <a href="mailto:hello@kiyansshop.com" className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold transition-colors hover:bg-white/20">
                  <Icon name="mail" className="h-[18px] w-[18px] text-crimson-300" /> hello@kiyansshop.com
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8">
              <h3 className="font-display text-lg font-extrabold text-navy-950">Shop a category instead</h3>
              <p className="mt-2 text-[13.5px] font-medium text-navy-500">Jump straight to what you were looking for.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link key={c.slug} to={`/category/${c.slug}`} className="rounded-full border-2 border-navy-100 px-3.5 py-1.5 text-[12px] font-extrabold text-navy-700 transition-all hover:border-crimson-600 hover:bg-crimson-600 hover:text-white">
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
              <div className="flex items-center gap-2.5 border-b border-navy-100 bg-navy-50/60 px-6 py-4">
                <Icon name="pin" className="h-[18px] w-[18px] text-crimson-600" />
                <h3 className="font-display text-base font-extrabold text-navy-950">Dzorwulu, Accra — Flagship store</h3>
              </div>
              <div className="relative h-52 bg-navy-50">
                {/* stylised map placeholder — brand-coloured grid with a pin */}
                <div className="absolute inset-0 opacity-70"
                     style={{ backgroundImage: 'linear-gradient(#dbe7ff 1px, transparent 1px), linear-gradient(90deg,#dbe7ff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(27,49,219,.12),transparent_60%)]" />
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                  <span className="relative grid h-11 w-11 place-items-center rounded-full bg-crimson-600 text-white shadow-glow">
                    <Icon name="store" className="h-5 w-5" />
                    <span className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-crimson-600" />
                  </span>
                </span>
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[12px] font-extrabold text-navy-900 shadow-card">
                  Kiyan&rsquo;s Shop · Dzorwulu, Accra
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* branches */}
      <section className="section bg-navy-50/60">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Branches"
            title="Find a Store Near You"
            text="12 branches across Ghana, working together with our online platform to bring quality products closer to you."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BRANCHES.map((b, i) => (
              <div key={b.city} className="animate-fade-up rounded-2xl border border-navy-100 bg-white p-6 shadow-card" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-extrabold text-navy-950">{b.city}</h3>
                  <span className="chip bg-navy-50 text-navy-700">{b.areas.length} {b.areas.length === 1 ? 'store' : 'stores'}</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {b.areas.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-[13.5px] font-semibold text-navy-600">
                      <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-crimson-500" /> {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faqs */}
      <section className="section">
        <div className="shell max-w-3xl">
          <SectionHeading align="center" eyebrow="FAQs" title="Quick Answers" text="The questions our customers ask most often." />
          <div className="space-y-3">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={`overflow-hidden rounded-2xl border-2 transition-colors ${open ? 'border-navy-200 bg-white' : 'border-navy-100 bg-white'}`}>
                  <button
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex-1 font-display text-[15px] font-extrabold text-navy-950">{f.q}</span>
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-crimson-600 text-white' : 'bg-navy-50 text-navy-700'}`}>
                      <Icon name="plus" className="h-4 w-4" strokeWidth={3} />
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <p className="overflow-hidden px-5 pb-5 text-[14px] font-medium leading-relaxed text-navy-600">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
