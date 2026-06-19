import CategoryCard from '../../components/store/CategoryCard.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { categories, products } from '../../data/mockData.js';

export default function CategoriesPage() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="Categories" description="Browse marketplace departments with rich category cards." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
      <div className="mt-12"><SectionHeader title="Category Highlights" /><ProductGrid products={products.slice(0, 4)} /></div>
    </section>
  );
}
