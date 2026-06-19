import { Eye, Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice.js';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice.js';
import { openQuickView, showToast, toggleCart } from '../../features/ui/uiSlice.js';
import { discount, money } from '../../utils/format.js';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);
  const wished = wishlist.some((item) => item.id === product.id);

  const add = () => {
    dispatch(addToCart(product));
    dispatch(showToast({ title: 'Added to cart', text: product.name }));
    dispatch(toggleCart());
  };

  return (
    <article className="card group overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <span className="badge absolute left-3 top-3 bg-white/95 text-brand-700 shadow-sm dark:bg-slate-950/90 dark:text-brand-100">{product.badge}</span>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
          <button className="grid h-10 w-10 place-items-center rounded-lg bg-white text-slate-700 shadow-card dark:bg-slate-950 dark:text-white" onClick={() => dispatch(toggleWishlist(product))} aria-label="Toggle wishlist">
            <Heart size={18} className={wished ? 'fill-market-coral text-market-coral' : ''} />
          </button>
          <button className="grid h-10 w-10 place-items-center rounded-lg bg-white text-slate-700 shadow-card dark:bg-slate-950 dark:text-white" onClick={() => dispatch(openQuickView(product))} aria-label="Quick view">
            <Eye size={18} />
          </button>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>{product.brand}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-500"><Star size={14} className="fill-amber-400" /> {product.rating}</span>
        </div>
        <Link to={`/products/${product.id}`} className="line-clamp-2 min-h-11 text-sm font-bold leading-5 hover:text-brand-600">{product.name}</Link>
        <div className="mt-3 flex items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold">{money(product.price)}</span>
              <span className="text-xs text-slate-400 line-through">{money(product.mrp)}</span>
            </div>
            <span className="text-xs font-semibold text-emerald-600">{discount(product.price, product.mrp)}% off</span>
          </div>
          <button className="btn-primary h-10 w-10 p-0" onClick={add} aria-label="Add to cart"><ShoppingCart size={18} /></button>
        </div>
      </div>
    </article>
  );
}
