import { useState } from 'react';
import Icon from './Icon';

const PERKS = ['New products', 'Exclusive discounts', 'Special promotions', 'Best deals', 'Seasonal offers'];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | error | done

  const submit = (e) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim());
    if (!valid) return setState('error');
    setState('done');
    setEmail('');
  };

  return (
    <section className="relative overflow-hidden bg-navy-950 py-14 sm:py-20">
      <div className="absolute inset-0 bg-split-gradient opacity-95" />
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-royal-500/30 blur-3xl" />
      <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-crimson-600/30 blur-3xl" />

      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <span className="eyebrow text-crimson-300">
            <span className="h-[2px] w-6 rounded-full bg-current" /> Newsletter
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Be the First to Know
          </h2>
          <p className="mt-3 max-w-md text-[15px] font-medium text-navy-100">
            Sign up and get the best of Kiyan&rsquo;s Shop delivered straight to your inbox.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {PERKS.map((p) => (
              <li key={p} className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11.5px] font-bold text-white backdrop-blur-sm">
                <Icon name="check" className="h-3.5 w-3.5 text-crimson-300" strokeWidth={3} /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-7">
          {state === 'done' ? (
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-crimson-600">
                <Icon name="check" className="h-7 w-7" strokeWidth={3} />
              </span>
              <p className="font-display text-xl font-extrabold text-white">You&rsquo;re on the list!</p>
              <p className="text-sm font-medium text-navy-100">Watch your inbox for our next round of deals.</p>
              <button onClick={() => setState('idle')} className="mt-1 text-xs font-extrabold uppercase tracking-wide text-crimson-300 hover:text-white">
                Add another email
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="newsletter-email" className="block text-[11px] font-extrabold uppercase tracking-[.18em] text-navy-100">
                Enter your email address
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                  placeholder="you@example.com"
                  aria-invalid={state === 'error'}
                  className={`w-full rounded-full border-2 bg-white/95 px-5 py-3.5 text-sm font-semibold text-navy-950 outline-none transition-all placeholder:text-navy-400 focus:ring-4
                    ${state === 'error' ? 'border-crimson-400 focus:ring-crimson-300/40' : 'border-transparent focus:border-white focus:ring-white/30'}`}
                />
                <button type="submit" className="btn-primary shrink-0 px-7 py-3.5">
                  Subscribe <Icon name="send" className="h-4 w-4" />
                </button>
              </div>
              {state === 'error' && (
                <p className="mt-2.5 flex items-center gap-1.5 pl-1 text-xs font-bold text-crimson-200">
                  <Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} /> Please enter a valid email address.
                </p>
              )}
              <p className="mt-3 pl-1 text-[11px] font-medium text-navy-200">
                No spam — just genuine offers. Unsubscribe any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
