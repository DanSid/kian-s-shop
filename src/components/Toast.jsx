import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import Icon from './Icon';

export default function Toast() {
  const { toast, setCartOpen } = useShop();
  if (!toast) return null;
  const { product, qty } = toast;

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[80] w-[92%] max-w-md -translate-x-1/2 sm:left-auto sm:right-5 sm:translate-x-0">
      <div className="pointer-events-auto flex animate-slide-in items-center gap-3 rounded-2xl border border-navy-100 bg-white p-3 shadow-lift">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-700 text-white">
          <Icon name="check" className="h-5 w-5" strokeWidth={3} />
        </span>
        <img src={product.image} alt="" className="h-11 w-11 shrink-0 rounded-lg bg-navy-50 object-contain p-1" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-crimson-600">Added to cart</p>
          <p className="truncate text-[13px] font-bold text-navy-950">{qty} × {product.shortName}</p>
        </div>
        <button onClick={() => setCartOpen(true)} className="shrink-0 rounded-full bg-navy-50 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wide text-navy-800 transition-colors hover:bg-navy-700 hover:text-white">
          View
        </button>
      </div>
    </div>
  );
}
