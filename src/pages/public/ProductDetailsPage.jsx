import { Link, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import ProductGallery from '../../components/store/ProductGallery.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import ProductSummary from '../../components/store/ProductSummary.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { products } from '../../data/mockData.js';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((entry) => entry.id === id) || products[0];
  return (
    <section className="container-page py-8">
      <div className="mb-6 flex items-center gap-2 text-sm text-slate-500"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/products">Products</Link><ChevronRight size={14} />{product.name}</div>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <ProductGallery product={product} />
        <ProductSummary product={product} />
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {['Specifications', 'Shipping', 'Returns'].map((title) => <div key={title} className="card p-5"><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Premium marketplace-ready content block with clear buyer confidence details.</p></div>)}
      </div>
      <section className="mt-12">
        <SectionHeader title="Recently Viewed Products" />
        <ProductGrid products={products.filter((entry) => entry.id !== product.id).slice(0, 4)} />
      </section>
    </section>
  );
}
