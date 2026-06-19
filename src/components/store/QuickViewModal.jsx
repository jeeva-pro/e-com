import { useDispatch, useSelector } from 'react-redux';
import { closeQuickView } from '../../features/ui/uiSlice.js';
import Modal from '../ui/Modal.jsx';
import ProductGallery from './ProductGallery.jsx';
import ProductSummary from './ProductSummary.jsx';

export default function QuickViewModal() {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.ui.quickViewProduct);

  if (!product) return null;

  return (
    <Modal title="Quick view" onClose={() => dispatch(closeQuickView())}>
      <div className="grid gap-6 md:grid-cols-2">
        <ProductGallery product={product} />
        <ProductSummary product={product} compact />
      </div>
    </Modal>
  );
}
