import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EmptyState({ title = 'Nothing here yet', text = 'Explore the marketplace to add products.', action = 'Browse products', to = '/products' }) {
  return (
    <div className="card flex min-h-72 flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100">
        <ShoppingBag size={26} />
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">{text}</p>
      <Link className="btn-primary mt-5" to={to}>{action}</Link>
    </div>
  );
}
