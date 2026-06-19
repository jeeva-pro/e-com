import { BarChart3, Boxes, CreditCard, LayoutDashboard, LogOut, Menu, Package, Settings, Store, Ticket, UserCog, Users, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../features/ui/uiSlice.js';

const iconMap = { dashboard: LayoutDashboard, profile: UserCog, addresses: Store, orders: Package, wishlist: Package, notifications: Package, settings: Settings, products: Boxes, inventory: Boxes, coupons: Ticket, reports: BarChart3, payouts: CreditCard, users: Users, vendors: Store, payments: CreditCard, categories: Boxes };

const navByType = {
  customer: [
    ['Dashboard', '/dashboard', 'dashboard'],
    ['My Profile', '/dashboard/profile', 'profile'],
    ['Addresses', '/dashboard/addresses', 'addresses'],
    ['Orders', '/dashboard/orders', 'orders'],
    ['Wishlist', '/dashboard/wishlist', 'wishlist'],
    ['Notifications', '/dashboard/notifications', 'notifications'],
    ['Settings', '/dashboard/settings', 'settings'],
  ],
  vendor: [
    ['Overview', '/vendor', 'dashboard'],
    ['Products', '/vendor/products', 'products'],
    ['Add Product', '/vendor/products/add', 'products'],
    ['Inventory', '/vendor/inventory', 'inventory'],
    ['Orders', '/vendor/orders', 'orders'],
    ['Coupons', '/vendor/coupons', 'coupons'],
    ['Sales Reports', '/vendor/reports', 'reports'],
    ['Payouts', '/vendor/payouts', 'payouts'],
    ['Vendor Profile', '/vendor/profile', 'profile'],
  ],
  admin: [
    ['Analytics', '/admin', 'dashboard'],
    ['Users', '/admin/users', 'users'],
    ['Vendors', '/admin/vendors', 'vendors'],
    ['Products', '/admin/products', 'products'],
    ['Categories', '/admin/categories', 'categories'],
    ['Orders', '/admin/orders', 'orders'],
    ['Payments', '/admin/payments', 'payments'],
    ['Coupons', '/admin/coupons', 'coupons'],
    ['Reports', '/admin/reports', 'reports'],
    ['Settings', '/admin/settings', 'settings'],
  ],
};

export default function DashboardLayout({ type = 'customer' }) {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const { pathname } = useLocation();
  const nav = navByType[type];

  const sidebar = (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <Link to="/" className="mb-6 flex items-center gap-2 text-lg font-black"><span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm text-white dark:bg-white dark:text-slate-950">NM</span> NovaMart</Link>
      <nav className="grid gap-1">
        {nav.map(([label, to, icon]) => {
          const Icon = iconMap[icon] || LayoutDashboard;
          return (
            <NavLink key={to} to={to} end={to === `/${type === 'customer' ? 'dashboard' : type}`} onClick={() => setOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          );
        })}
      </nav>
      <Link to="/" className="mt-auto flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-500"><LogOut size={18} /> Storefront</Link>
    </aside>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="fixed inset-y-0 left-0 z-30 hidden w-72 lg:block">{sidebar}</div>
      {open && <div className="fixed inset-0 z-50 bg-slate-950/60 lg:hidden"><div className="h-full w-72">{sidebar}</div><button className="absolute right-4 top-4 text-white" onClick={() => setOpen(false)}><X /></button></div>}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <button className="btn-secondary h-10 w-10 p-0 lg:hidden" onClick={() => setOpen(true)}><Menu size={18} /></button>
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">{type} workspace</p>
                <h1 className="text-lg font-black capitalize">{pathname.split('/').filter(Boolean).pop()?.replace('-', ' ') || 'Dashboard'}</h1>
              </div>
            </div>
            <button className="btn-secondary" onClick={() => dispatch(toggleTheme())}>{theme === 'dark' ? 'Light' : 'Dark'} Mode</button>
          </div>
        </header>
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
