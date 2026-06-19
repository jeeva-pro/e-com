import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const links = ['About Us', 'Contact Us', 'FAQ', 'Offers'];
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="container-page grid gap-8 py-10 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-black text-white dark:bg-white dark:text-slate-950">NM</span>
            <span className="text-lg font-black">NovaMart</span>
          </div>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">A premium marketplace experience for shoppers, vendors, and enterprise commerce teams.</p>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Marketplace</h4>
          <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            {links.map((link) => <Link key={link} to={`/${link.toLowerCase().replaceAll(' ', '-')}`}>{link}</Link>)}
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Dashboards</h4>
          <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <Link to="/dashboard">Customer Dashboard</Link>
            <Link to="/vendor">Vendor Dashboard</Link>
            <Link to="/admin">Admin Dashboard</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-bold">Contact</h4>
          <div className="grid gap-3 text-sm text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2"><Mail size={16} /> support@novamart.dev</span>
            <span className="flex items-center gap-2"><Phone size={16} /> +1 800 555 0199</span>
            <span className="flex items-center gap-2"><MapPin size={16} /> Commerce District, Suite 120</span>
          </div>
          <div className="mt-4 flex gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => <span key={index} className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 dark:bg-slate-900"><Icon size={16} /></span>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
