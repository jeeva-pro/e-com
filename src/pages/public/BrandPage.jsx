import BrandCard from '../../components/store/BrandCard.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { brands, products } from '../../data/mockData.js';

export default function BrandPage() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="Brand Store" description="Premium storefront page for curated vendor and brand collections." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{brands.map((brand) => <BrandCard key={brand.id} brand={brand} />)}</div>
      <div className="mt-12"><SectionHeader title="Brand Picks" /><ProductGrid products={products.slice(0, 4)} /></div>
    </section>
  );
}
