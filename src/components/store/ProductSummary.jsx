import { Heart, ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice.js';
import { toggleWishlist } from '../../features/wishlist/wishlistSlice.js';
import { showToast, toggleCart } from '../../features/ui/uiSlice.js';
import { discount, money } from '../../utils/format.js';

export default function ProductSummary({ product, compact = false }) {
  const dispatch = useDispatch();
  const add = () => {
    dispatch(addToCart(product));
    dispatch(showToast({ title: 'Added to cart', text: product.name }));
    dispatch(toggleCart());
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100">{product.badge}</span>
        <span className="badge bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"><Star size={14} className="mr-1 fill-amber-400" /> {product.rating} ({product.reviews})</span>
      </div>
      <h1 className={`${compact ? 'text-2xl' : 'text-3xl lg:text-4xl'} font-extrabold leading-tight`}>{product.name}</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{product.description}</p>
      <div className="mt-5 flex flex-wrap items-end gap-3">
        <span className="text-3xl font-black">{money(product.price)}</span>
        <span className="text-lg text-slate-400 line-through">{money(product.mrp)}</span>
        <span className="badge bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">{discount(product.price, product.mrp)}% off</span>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button className="btn-primary" onClick={add}><ShoppingCart size={18} /> Add to Cart</button>
        <button className="btn-secondary" onClick={() => dispatch(toggleWishlist(product))}><Heart size={18} /> Wishlist</button>
      </div>
      <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-3"><Truck className="text-brand-600" size={20} /> Express delivery available</div>
        <div className="flex items-center gap-3"><ShieldCheck className="text-emerald-600" size={20} /> Secure payment and easy returns</div>
      </div>
    </div>
  );
}
