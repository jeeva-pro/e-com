import { ArrowRight, BadgeCheck, Truck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { brands, categories, products } from '../../data/mockData.js';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import CategoryCard from '../../components/store/CategoryCard.jsx';
import BrandCard from '../../components/store/BrandCard.jsx';

export default function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=2200&q=80" alt="Premium ecommerce marketplace" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="container-page relative grid min-h-[72vh] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold backdrop-blur">Enterprise marketplace frontend</p>
            <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">NovaMart Marketplace</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">A premium Amazon, Flipkart, and Shopify inspired shopping UI with polished dashboards for customers, vendors, and admins.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/home" className="btn-primary">Start Shopping <ArrowRight size={18} /></Link>
              <Link to="/admin" className="btn-secondary border-white/20 bg-white/10 text-white hover:bg-white/20">View Dashboard</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[['Fast Fulfillment', Truck], ['Verified Vendors', BadgeCheck], ['Smart Discovery', Zap]].map(([label, Icon]) => (
              <div key={label} className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur">
                <Icon className="mb-4 text-market-amber" />
                <p className="font-bold">{label}</p>
                <p className="mt-2 text-sm text-slate-200">Responsive commerce UI built for conversion and operational clarity.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-page py-12">
        <SectionHeader title="Shop by Category" description="Rich marketplace categories with mobile-first cards and visual browsing." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
      </section>
      <section className="container-page py-12">
        <SectionHeader title="Featured Products" action={<Link to="/products" className="btn-secondary">View all</Link>} />
        <ProductGrid products={products.slice(0, 4)} />
      </section>
      <section className="container-page py-12">
        <SectionHeader title="Trusted Brands" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{brands.map((brand) => <BrandCard key={brand.id} brand={brand} />)}</div>
      </section>
    </>
  );
}
