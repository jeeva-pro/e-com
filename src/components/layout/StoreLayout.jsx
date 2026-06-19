import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import CartDrawer from '../overlays/CartDrawer.jsx';
import WishlistDrawer from '../overlays/WishlistDrawer.jsx';
import NotificationPanel from '../overlays/NotificationPanel.jsx';
import QuickViewModal from '../store/QuickViewModal.jsx';
import Toast from '../ui/Toast.jsx';
import AIChatbot from '../overlays/AIChatbot.jsx';

export default function StoreLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <WishlistDrawer />
      <NotificationPanel />
      <QuickViewModal />
      <AIChatbot />
      <Toast />
    </div>
  );
}
