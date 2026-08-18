import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { cedi } from '../lib/format';
import Icon from './Icon';
import Stars from './Stars';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, inWishlist } = useShop();
  const wished = inWishlist(product.id);

  return (
    <article
      className="group relative flex h-full animate-fade-up flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lift"
      style={{ animationDelay: `${Math.min(index, 11) * 45}ms` }}
    >
      {/* badges */}
      <div className="absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
        {product.discount > 0 && (
          <span className="chip bg-crimson-600 text-white shadow-sm">-{product.discount}%</span>
        )}
        {product.isNew && !product.discount && (
          <span className="chip bg-navy-700 text-white shadow-sm">New</span>
        )}
        {!product.inStock && <span className="chip bg-navy-900/85 text-white">Sold out</span>}
      </div>

      <button
        onClick={() => toggleWishlist(product.id)}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
        className={`absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border transition-all duration-300
          ${wished
            ? 'border-crimson-200 bg-crimson-50 text-crimson-600'
            : 'border-navy-100 bg-white/90 text-navy-400 opacity-0 hover:border-crimson-200 hover:text-crimson-600 group-hover:opacity-100 focus:opacity-100'}`}
      >
        <Icon name="heart" filled={wished} className="h-[17px] w-[17px]" />
      </button>

      {/* image */}
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden bg-gradient-to-b from-navy-50/70 to-white p-4">
        <div className="aspect-square w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.09]"
          />
        </div>
        <span className="pointer-events-none absolute inset-x-4 bottom-3 flex translate-y-3 items-center justify-center gap-1.5 rounded-full bg-navy-950/85 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Icon name="eye" className="h-4 w-4" /> View details
        </span>
      </Link>

      {/* body */}
      <div className="flex flex-1 flex-col p-4 pt-3">
        <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-navy-400">{product.brand}</span>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6rem] text-[13.5px] font-bold leading-snug text-navy-950">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-navy-700">
            {product.shortName}
          </Link>
        </h3>

        <div className="mt-2">
          <Stars rating={product.rating} reviews={product.reviews} />
        </div>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-display text-lg font-extrabold leading-none text-navy-950">{cedi(product.price)}</span>
          {product.oldPrice && (
            <span className="text-xs font-bold leading-none text-navy-300 line-through">{cedi(product.oldPrice)}</span>
          )}
        </div>

        {product.inStock && product.unitsLeft < 12 && (
          <div className="mt-3">
            <div className="h-1.5 overflow-hidden rounded-full bg-navy-100">
              <div className="h-full rounded-full bg-deal-gradient" style={{ width: `${Math.max(12, 100 - product.unitsLeft * 7)}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] font-bold text-crimson-600">Only {product.unitsLeft} left in stock</p>
          </div>
        )}

        <button
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-[12.5px] font-extrabold uppercase tracking-wide transition-all duration-300
            ${product.inStock
              ? 'bg-navy-50 text-navy-800 hover:bg-navy-700 hover:text-white'
              : 'cursor-not-allowed bg-navy-50 text-navy-300'}`}
        >
          <Icon name="cart" className="h-4 w-4" />
          {product.inStock ? 'Add to cart' : 'Out of stock'}
        </button>
      </div>
    </article>
  );
}
