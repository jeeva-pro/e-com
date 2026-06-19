import FiltersSidebar from '../../components/store/FiltersSidebar.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import Pagination from '../../components/ui/Pagination.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { products } from '../../data/mockData.js';

export default function ProductListingPage() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="Product Listing" description="Advanced filters, sort options, quick view, wishlist, and cart-ready product cards." />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">Showing {products.length} premium products</p>
        <select className="soft-input w-full sm:w-56"><option>Sort by Featured</option><option>Price: Low to High</option><option>Highest Rated</option></select>
      </div>
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <FiltersSidebar />
        <div><ProductGrid products={products} /><Pagination /></div>
      </div>
    </section>
  );
}
