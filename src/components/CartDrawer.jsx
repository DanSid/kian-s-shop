import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { cedi } from '../lib/format';
import Icon from './Icon';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, lines, count, subtotal, savings, shipping, freeShippingAt, setQty, remove, clear } = useShop();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setCartOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setCartOpen]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen]);

  const toFree = Math.max(0, freeShippingAt - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingAt) * 100);

  return (
    <div className={`fixed inset-0 z-[70] ${cartOpen ? '' : 'pointer-events-none'}`} aria-hidden={!cartOpen}>
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${cartOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out
          ${cartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <header className="flex items-center gap-3 bg-brand-gradient px-5 py-4 text-white">
          <Icon name="cart" className="h-6 w-6" />
          <div className="flex-1">
            <h2 className="font-display text-lg font-extrabold leading-none">Your Cart</h2>
            <p className="mt-1 text-xs font-semibold text-navy-200">{count} item{count === 1 ? '' : 's'} ready for checkout</p>
          </div>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full bg-white/15 transition-colors hover:bg-crimson-600">
            <Icon name="close" className="h-[18px] w-[18px]" />
          </button>
        </header>

        {lines.length > 0 && (
          <div className="border-b border-navy-100 bg-navy-50/60 px-5 py-3">
            <p className="text-[11.5px] font-bold text-navy-700">
              {toFree > 0 ? <>Add <span className="text-crimson-600">{cedi(toFree)}</span> more for free delivery</> : <span className="text-crimson-600">You&rsquo;ve unlocked free delivery!</span>}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-navy-200">
              <div className="h-full rounded-full bg-deal-gradient transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
              <span className="grid h-20 w-20 place-items-center rounded-2xl bg-navy-50 text-navy-300">
                <Icon name="cart" className="h-9 w-9" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold text-navy-950">Your cart is empty</p>
                <p className="mt-1 text-sm font-medium text-navy-400">Browse our categories and find something you love.</p>
              </div>
              <Link to="/categories" onClick={() => setCartOpen(false)} className="btn-blue">
                Explore Categories <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-navy-50">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 py-4">
                  <Link to={`/product/${product.slug}`} onClick={() => setCartOpen(false)} className="shrink-0">
                    <img src={product.image} alt="" className="h-20 w-20 rounded-xl border border-navy-100 bg-navy-50/60 object-contain p-1.5" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-navy-400">{product.brand}</p>
                    <Link to={`/product/${product.slug}`} onClick={() => setCartOpen(false)} className="line-clamp-2 text-[13px] font-bold leading-snug text-navy-950 hover:text-navy-700">
                      {product.shortName}
                    </Link>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-lg border-2 border-navy-100">
                        <button onClick={() => setQty(product.id, qty - 1)} aria-label="Decrease quantity" className="grid h-7 w-7 place-items-center text-navy-600 transition-colors hover:text-crimson-600">
                          <Icon name="minus" className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>
                        <span className="w-7 text-center text-xs font-extrabold tabular-nums text-navy-950">{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} aria-label="Increase quantity" className="grid h-7 w-7 place-items-center text-navy-600 transition-colors hover:text-navy-800">
                          <Icon name="plus" className="h-3.5 w-3.5" strokeWidth={3} />
                        </button>
                      </div>
                      <button onClick={() => remove(product.id)} aria-label="Remove item" className="text-navy-300 transition-colors hover:text-crimson-600">
                        <Icon name="trash" className="h-4 w-4" />
                      </button>
                      <span className="ml-auto font-display text-sm font-extrabold text-navy-950">{cedi(product.price * qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t border-navy-100 bg-navy-50/50 px-5 py-4">
            <dl className="space-y-1.5 text-sm">
              <div className="flex justify-between font-semibold text-navy-600">
                <dt>Subtotal</dt><dd className="tabular-nums">{cedi(subtotal)}</dd>
              </div>
              <div className="flex justify-between font-semibold text-navy-600">
                <dt>Delivery</dt>
                <dd className="tabular-nums">{shipping === 0 ? <span className="font-extrabold text-crimson-600">Free</span> : cedi(shipping)}</dd>
              </div>
              {savings > 0 && (
                <div className="flex justify-between font-semibold text-crimson-600">
                  <dt>You save</dt><dd className="tabular-nums">-{cedi(savings)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-navy-200 pt-2 font-display text-base font-extrabold text-navy-950">
                <dt>Total</dt><dd className="tabular-nums">{cedi(subtotal + shipping)}</dd>
              </div>
            </dl>
            <Link to="/contact" onClick={() => setCartOpen(false)} className="btn-primary mt-4 w-full">
              Place your order <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
            <div className="mt-2.5 flex items-center justify-between">
              <button onClick={clear} className="text-[11px] font-bold uppercase tracking-wide text-navy-400 transition-colors hover:text-crimson-600">
                Clear cart
              </button>
              <span className="flex items-center gap-1.5 text-[11px] font-bold text-navy-500">
                <Icon name="shield" className="h-3.5 w-3.5 text-navy-700" /> Secure checkout
              </span>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
