import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { categories, offers, products } from '../../data/mockData.js';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import CategoryCard from '../../components/store/CategoryCard.jsx';

export default function HomePage() {
  return (
    <>
      <section className="bg-white py-10 dark:bg-slate-950">
        <div className="container-page grid gap-6 lg:grid-cols-[1.5fr_0.8fr]">
          <div className="relative min-h-80 overflow-hidden rounded-lg bg-slate-950 p-8 text-white">
            <img src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=1800&q=80" alt="Marketplace offers" className="absolute inset-0 h-full w-full object-cover opacity-45" />
            <div className="relative max-w-xl">
              <p className="badge bg-white/15 text-white">Mega Market Days</p>
              <h1 className="mt-4 text-4xl font-black sm:text-5xl">Premium picks, sharper prices.</h1>
              <p className="mt-4 text-slate-200">Curated deals across electronics, fashion, home, beauty, and creator gear.</p>
              <Link to="/offers" className="btn-primary mt-6">Explore offers <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="grid gap-4">
            {offers.slice(0, 3).map((offer) => {
              const Icon = offer.icon;
              return (
                <div key={offer.title} className="card flex items-center gap-4 p-5">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Icon /></span>
                  <div><p className="font-bold">{offer.title}</p><p className="text-sm text-slate-500">{offer.detail}</p></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="container-page py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {[['Genuine Products', ShieldCheck], ['Fresh Launches', Sparkles], ['Fast Delivery', Clock]].map(([title, Icon]) => (
            <div key={title} className="card flex items-center gap-4 p-5"><Icon className="text-brand-600" /><strong>{title}</strong></div>
          ))}
        </div>
      </section>
      <section className="container-page py-10">
        <SectionHeader title="Popular Categories" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.slice(0, 3).map((category) => <CategoryCard key={category.id} category={category} />)}</div>
      </section>
      <section className="container-page py-10">
        <SectionHeader title="Recommended for You" action={<Link className="btn-secondary" to="/products">All products</Link>} />
        <ProductGrid products={products} />
      </section>
    </>
  );
}
