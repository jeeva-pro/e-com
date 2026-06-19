export default function DashboardFormPage({ title, variant = 'profile' }) {
  const isProduct = variant === 'product';
  const isSettings = variant === 'settings';
  return (
    <div className="grid gap-6">
      <div className="card p-6">
        <h2 className="mb-2 text-2xl font-black">{title}</h2>
        <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">Reusable responsive form UI ready to connect to frontend service calls.</p>
        <form className="grid gap-4 lg:grid-cols-2">
          {isProduct ? (
            <>
              <input className="soft-input" placeholder="Product name" />
              <input className="soft-input" placeholder="Brand" />
              <select className="soft-input"><option>Electronics</option><option>Fashion</option><option>Home Living</option></select>
              <input className="soft-input" placeholder="Price" />
              <input className="soft-input" placeholder="Stock" />
              <input className="soft-input" placeholder="SKU" />
              <textarea className="soft-input min-h-36 lg:col-span-2" placeholder="Product description" />
            </>
          ) : isSettings ? (
            <>
              <label className="card flex items-center justify-between p-4 lg:col-span-2"><span><strong className="block">Email notifications</strong><small className="text-slate-500">Receive order, payout, and account updates.</small></span><input type="checkbox" defaultChecked className="h-5 w-5 accent-brand-600" /></label>
              <label className="card flex items-center justify-between p-4 lg:col-span-2"><span><strong className="block">Dark mode preference</strong><small className="text-slate-500">Keep the interface comfortable in low light.</small></span><input type="checkbox" className="h-5 w-5 accent-brand-600" /></label>
              <input className="soft-input" placeholder="Store timezone" />
              <input className="soft-input" placeholder="Currency" />
            </>
          ) : (
            <>
              <input className="soft-input" placeholder="Full name" defaultValue="Aarav Mehta" />
              <input className="soft-input" placeholder="Email" defaultValue="aarav@novamart.dev" />
              <input className="soft-input" placeholder="Phone" defaultValue="+91 98765 43210" />
              <input className="soft-input" placeholder="Role" defaultValue="Marketplace Customer" />
              <textarea className="soft-input min-h-32 lg:col-span-2" placeholder="Bio or company profile" />
            </>
          )}
          <button className="btn-primary lg:col-span-2">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
