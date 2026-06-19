import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { applyCoupon, removeFromCart } from '../../features/cart/cartSlice.js';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { money } from '../../utils/format.js';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!items.length) return <section className="container-page py-10"><EmptyState title="Your cart is empty" /></section>;
  return (
    <section className="container-page py-8">
      <h1 className="mb-6 text-3xl font-black">Cart</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4">{items.map((item) => <div key={item.id} className="card flex gap-4 p-4"><img src={item.image} alt={item.name} className="h-24 w-24 rounded-lg object-cover" /><div className="flex-1"><p className="font-bold">{item.name}</p><p className="text-sm text-slate-500">Qty {item.quantity}</p><p className="font-black text-brand-600">{money(item.price * item.quantity)}</p></div><button className="text-market-coral" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button></div>)}</div>
        <aside className="card h-fit p-5"><h2 className="mb-4 font-bold">Order Summary</h2><input className="soft-input mb-3" placeholder="Coupon code" /><button className="btn-secondary mb-4 w-full" onClick={() => dispatch(applyCoupon('MEGA45'))}>Apply Coupon</button><div className="flex justify-between"><span>Subtotal</span><strong>{money(subtotal)}</strong></div><Link to="/checkout" className="btn-primary mt-5 w-full">Proceed to Checkout</Link></aside>
      </div>
    </section>
  );
}
