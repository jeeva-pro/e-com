import { Link } from 'react-router-dom';
import { CreditCard, MapPin, PackageCheck } from 'lucide-react';
import { useSelector } from 'react-redux';
import { money } from '../../utils/format.js';

export default function CheckoutPage() {
  const items = useSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <section className="container-page py-8">
      <h1 className="mb-6 text-3xl font-black">Checkout</h1>
      <div className="mb-8 grid gap-4 md:grid-cols-3">{[['Address', MapPin], ['Payment', CreditCard], ['Review', PackageCheck]].map(([label, Icon], index) => <div key={label} className="card flex items-center gap-3 p-4"><span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Icon size={18} /></span><strong>Step {index + 1}: {label}</strong></div>)}</div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-5">
          <div className="card p-5"><h2 className="mb-4 font-bold">Shipping Address</h2><div className="grid gap-3 sm:grid-cols-2"><input className="soft-input" placeholder="Full name" /><input className="soft-input" placeholder="Phone" /><input className="soft-input sm:col-span-2" placeholder="Address" /><input className="soft-input" placeholder="City" /><input className="soft-input" placeholder="ZIP code" /></div></div>
          <div className="card p-5"><h2 className="mb-4 font-bold">Payment Method</h2><div className="grid gap-3"><input className="soft-input" placeholder="Card number" /><div className="grid gap-3 sm:grid-cols-2"><input className="soft-input" placeholder="MM/YY" /><input className="soft-input" placeholder="CVV" /></div></div></div>
        </div>
        <aside className="card h-fit p-5"><h2 className="mb-4 font-bold">Summary</h2>{items.map((item) => <div key={item.id} className="mb-3 flex justify-between text-sm"><span>{item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}<div className="border-t border-slate-200 pt-4 dark:border-slate-800"><div className="flex justify-between"><span>Total</span><strong>{money(subtotal || 749)}</strong></div><Link to="/order-success" className="btn-primary mt-5 w-full">Place Order</Link></div></aside>
      </div>
    </section>
  );
}
