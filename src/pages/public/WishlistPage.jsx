import { useSelector } from 'react-redux';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

export default function WishlistPage({ compact = false }) {
  const items = useSelector((state) => state.wishlist.items);
  return (
    <section className={compact ? '' : 'container-page py-8'}>
      {!compact && <h1 className="mb-6 text-3xl font-black">Wishlist</h1>}
      {items.length ? <ProductGrid products={items} /> : <EmptyState title="Wishlist is empty" text="Tap the heart icon on any product to save it here." />}
    </section>
  );
}
