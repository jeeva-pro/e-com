import { Bell, Heart, Menu, Mic, Moon, Search, ShoppingCart, Sun, User, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { categories } from '../../data/mockData.js';
import { toggleCart, toggleNotifications, toggleTheme, toggleWishlistDrawer } from '../../features/ui/uiSlice.js';

const navItems = [
  { label: 'Home', to: '/home' },
  { label: 'Products', to: '/products' },
  { label: 'Categories', to: '/categories' },
  { label: 'Offers', to: '/offers' },
  { label: 'Brands', to: '/brands/aurora' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const theme = useSelector((state) => state.ui.theme);
  const cartCount = useSelector((state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  const wishCount = useSelector((state) => state.wishlist.items.length);

  const iconButton = 'relative grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container-page">
        <div className="flex h-16 items-center gap-3">
          <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 lg:hidden dark:border-slate-800" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">NM</span>
            <span className="hidden text-lg font-black sm:block">NovaMart</span>
          </Link>
          <nav className="ml-4 hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div key={item.to} className="relative" onMouseEnter={() => item.label === 'Categories' && setMegaOpen(true)}>
                <NavLink to={item.to} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}>
                  {item.label}
                </NavLink>
              </div>
            ))}
          </nav>
          <form className="ml-auto hidden max-w-md flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 lg:flex dark:border-slate-800 dark:bg-slate-900">
            <Search size={18} className="text-slate-400" />
            <input className="w-full bg-transparent text-sm outline-none" placeholder="Search phones, fashion, laptops..." />
            <Link to="/search" className="rounded-md bg-white p-1.5 text-slate-500 shadow-sm dark:bg-slate-800" aria-label="Voice search"><Mic size={16} /></Link>
          </form>
          <button className={iconButton} onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme">{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className={iconButton} onClick={() => dispatch(toggleNotifications())} aria-label="Notifications"><Bell size={18} /></button>
          <button className={iconButton} onClick={() => dispatch(toggleWishlistDrawer())} aria-label="Wishlist"><Heart size={18} />{wishCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-market-coral px-1 text-[10px] font-bold text-white">{wishCount}</span>}</button>
          <button className={iconButton} onClick={() => dispatch(toggleCart())} aria-label="Cart"><ShoppingCart size={18} />{cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">{cartCount}</span>}</button>
          <Link to="/login" className="hidden h-10 w-10 place-items-center rounded-lg bg-slate-950 text-white md:grid dark:bg-white dark:text-slate-950" aria-label="Login"><User size={18} /></Link>
        </div>
      </div>
      {megaOpen && (
        <div className="absolute left-0 right-0 top-16 hidden border-b border-slate-200 bg-white shadow-soft lg:block dark:border-slate-800 dark:bg-slate-950" onMouseLeave={() => setMegaOpen(false)}>
          <div className="container-page grid grid-cols-3 gap-5 py-6">
            {categories.slice(0, 6).map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.id} to={`/categories?type=${category.id}`} className="flex items-center gap-3 rounded-lg p-3 transition hover:bg-slate-100 dark:hover:bg-slate-900">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Icon size={20} /></span>
                  <span><strong className="block">{category.name}</strong><small className="text-slate-500">{category.count} products</small></span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 lg:hidden">
          <div className="h-full w-80 max-w-[86vw] bg-white p-4 dark:bg-slate-950">
            <div className="mb-5 flex items-center justify-between">
              <Link to="/" className="text-lg font-black">NovaMart</Link>
              <button className="btn-secondary h-10 w-10 p-0" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button>
            </div>
            <form className="mb-4 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-800">
              <Search size={18} />
              <input className="w-full bg-transparent text-sm outline-none" placeholder="Search marketplace" />
            </form>
            <div className="grid gap-1">
              {[...navItems, { label: 'Dashboard', to: '/dashboard' }, { label: 'Login', to: '/login' }].map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900">{item.label}</Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
