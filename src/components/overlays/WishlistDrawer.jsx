import { ShoppingCart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../features/cart/cartSlice.js';
import { toggleWishlistDrawer } from '../../features/ui/uiSlice.js';
import { money } from '../../utils/format.js';
import EmptyState from '../ui/EmptyState.jsx';
import DrawerShell from './DrawerShell.jsx';

export default function WishlistDrawer() {
  const dispatch = useDispatch();
  const { wishlistOpen } = useSelector((state) => state.ui);
  const items = useSelector((state) => state.wishlist.items);

  return (
    <DrawerShell open={wishlistOpen} title="Wishlist" onClose={() => dispatch(toggleWishlistDrawer())}>
      {items.length === 0 ? <EmptyState title="Wishlist is empty" text="Save items you love for later." /> : (
        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-bold">{item.name}</p>
                <p className="text-sm font-bold text-brand-600">{money(item.price)}</p>
                <button className="btn-secondary mt-2 py-2" onClick={() => dispatch(addToCart(item))}><ShoppingCart size={16} /> Add</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DrawerShell>
  );
}
