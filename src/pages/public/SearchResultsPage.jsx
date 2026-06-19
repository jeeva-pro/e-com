import { Mic, Search } from 'lucide-react';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { products } from '../../data/mockData.js';

export default function SearchResultsPage() {
  return (
    <section className="container-page py-8">
      <div className="card mb-8 flex flex-col gap-3 p-4 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-lg bg-slate-100 px-4 py-3 dark:bg-slate-800"><Search size={18} /><input className="w-full bg-transparent outline-none" defaultValue="premium tech deals" /></div>
        <button className="btn-secondary"><Mic size={18} /> Voice Search</button>
        <button className="btn-primary">Search</button>
      </div>
      <SectionHeader title="Search Results" description="Smart discovery layout with voice search controls and product recommendations." />
      <ProductGrid products={products.filter((product) => ['Electronics', 'Computing', 'Accessories'].includes(product.category))} />
    </section>
  );
}
