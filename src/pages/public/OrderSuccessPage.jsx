import { CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function OrderSuccessPage() {
  return (
    <section className="container-page py-16">
      <div className="card mx-auto max-w-2xl p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-emerald-500" size={64} />
        <h1 className="text-3xl font-black">Order Confirmed</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Your order #NM-10432 has been placed successfully.</p>
        <div className="mt-8 text-left">
          {['Order placed', 'Payment confirmed', 'Preparing shipment', 'Out for delivery'].map((step, index) => <div key={step} className="flex gap-3 border-l-2 border-brand-200 pb-5 pl-4 last:border-transparent"><span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{index + 1}</span><strong>{step}</strong></div>)}
        </div>
        <Link to="/dashboard/orders" className="btn-primary mt-4">Track Order</Link>
      </div>
    </section>
  );
}
