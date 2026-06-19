import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../features/cart/cartSlice.js';
import { toggleCart } from '../../features/ui/uiSlice.js';
import { money } from '../../utils/format.js';
import EmptyState from '../ui/EmptyState.jsx';
import DrawerShell from './DrawerShell.jsx';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const { cartOpen } = useSelector((state) => state.ui);
  const items = useSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <DrawerShell open={cartOpen} title="Cart" onClose={() => dispatch(toggleCart())}>
      {items.length === 0 ? (
        <EmptyState title="Your cart is empty" text="Premium picks are waiting for you." />
      ) : (
        <div className="flex h-full flex-col">
          <div className="grid gap-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm font-bold">{item.name}</p>
                  <p className="text-sm font-bold text-brand-600">{money(item.price)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button className="btn-secondary h-8 w-8 p-0" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}><Minus size={14} /></button>
                    <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                    <button className="btn-secondary h-8 w-8 p-0" onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}><Plus size={14} /></button>
                    <button className="ml-auto text-market-coral" onClick={() => dispatch(removeFromCart(item.id))} aria-label="Remove"><Trash2 size={17} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg bg-slate-100 p-4 dark:bg-slate-900">
            <div className="flex justify-between text-sm"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <Link to="/checkout" onClick={() => dispatch(toggleCart())} className="btn-primary mt-4 w-full">Checkout</Link>
          </div>
        </div>
      )}
    </DrawerShell>
  );
}
