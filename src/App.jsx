import { Navigate, Route, Routes } from 'react-router-dom';
import { useTheme } from './hooks/useTheme.js';
import StoreLayout from './components/layout/StoreLayout.jsx';
import DashboardLayout from './components/dashboard/DashboardLayout.jsx';
import LandingPage from './pages/public/LandingPage.jsx';
import HomePage from './pages/public/HomePage.jsx';
import ProductListingPage from './pages/public/ProductListingPage.jsx';
import ProductDetailsPage from './pages/public/ProductDetailsPage.jsx';
import SearchResultsPage from './pages/public/SearchResultsPage.jsx';
import CategoriesPage from './pages/public/CategoriesPage.jsx';
import BrandPage from './pages/public/BrandPage.jsx';
import OffersPage from './pages/public/OffersPage.jsx';
import CartPage from './pages/public/CartPage.jsx';
import WishlistPage from './pages/public/WishlistPage.jsx';
import CheckoutPage from './pages/public/CheckoutPage.jsx';
import OrderSuccessPage from './pages/public/OrderSuccessPage.jsx';
import AboutPage from './pages/public/AboutPage.jsx';
import ContactPage from './pages/public/ContactPage.jsx';
import FAQPage from './pages/public/FAQPage.jsx';
import NotFoundPage from './pages/public/NotFoundPage.jsx';
import AuthPage from './pages/auth/AuthPage.jsx';
import CustomerDashboard from './pages/dashboard/CustomerDashboard.jsx';
import DashboardTablePage from './pages/dashboard/DashboardTablePage.jsx';
import DashboardFormPage from './pages/dashboard/DashboardFormPage.jsx';
import VendorDashboard from './pages/dashboard/VendorDashboard.jsx';
import AdminDashboard from './pages/dashboard/AdminDashboard.jsx';

export default function App() {
  useTheme();

  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/search" element={<SearchResultsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/brands/:id" element={<BrandPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccessPage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/contact-us" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
      </Route>
      <Route path="/login" element={<AuthPage type="login" />} />
      <Route path="/admin-login" element={<AuthPage type="login" defaultRole="admin" />} />
      <Route path="/vendor-login" element={<AuthPage type="login" defaultRole="vendor" />} />
      <Route path="/register" element={<AuthPage type="register" />} />
      <Route path="/forgot-password" element={<AuthPage type="forgot" />} />
      <Route path="/otp-verification" element={<AuthPage type="otp" />} />
      <Route element={<DashboardLayout type="customer" />}>
        <Route path="/dashboard" element={<CustomerDashboard />} />
        <Route path="/dashboard/profile" element={<DashboardFormPage title="My Profile" variant="profile" />} />
        <Route path="/dashboard/addresses" element={<DashboardTablePage title="Address Management" type="addresses" />} />
        <Route path="/dashboard/orders" element={<DashboardTablePage title="Order History" type="orders" />} />
        <Route path="/dashboard/orders/:id" element={<DashboardTablePage title="Order Details" type="orderDetails" />} />
        <Route path="/dashboard/wishlist" element={<WishlistPage compact />} />
        <Route path="/dashboard/notifications" element={<DashboardTablePage title="Notifications" type="notifications" />} />
        <Route path="/dashboard/settings" element={<DashboardFormPage title="Settings" variant="settings" />} />
      </Route>
      <Route element={<DashboardLayout type="vendor" />}>
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/vendor/products" element={<DashboardTablePage title="Product Management" type="products" />} />
        <Route path="/vendor/products/add" element={<DashboardFormPage title="Add Product" variant="product" />} />
        <Route path="/vendor/products/:id/edit" element={<DashboardFormPage title="Edit Product" variant="product" />} />
        <Route path="/vendor/inventory" element={<DashboardTablePage title="Inventory Management" type="inventory" />} />
        <Route path="/vendor/orders" element={<DashboardTablePage title="Orders Management" type="orders" />} />
        <Route path="/vendor/coupons" element={<DashboardTablePage title="Coupons Management" type="coupons" />} />
        <Route path="/vendor/reports" element={<DashboardTablePage title="Sales Reports" type="reports" />} />
        <Route path="/vendor/payouts" element={<DashboardTablePage title="Payout History" type="payouts" />} />
        <Route path="/vendor/profile" element={<DashboardFormPage title="Vendor Profile" variant="profile" />} />
      </Route>
      <Route element={<DashboardLayout type="admin" />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<DashboardTablePage title="User Management" type="users" />} />
        <Route path="/admin/vendors" element={<DashboardTablePage title="Vendor Management" type="vendors" />} />
        <Route path="/admin/products" element={<DashboardTablePage title="Product Management" type="products" />} />
        <Route path="/admin/categories" element={<DashboardTablePage title="Category Management" type="categories" />} />
        <Route path="/admin/orders" element={<DashboardTablePage title="Order Management" type="orders" />} />
        <Route path="/admin/payments" element={<DashboardTablePage title="Payment Management" type="payments" />} />
        <Route path="/admin/coupons" element={<DashboardTablePage title="Coupon Management" type="coupons" />} />
        <Route path="/admin/reports" element={<DashboardTablePage title="Reports & Analytics" type="reports" />} />
        <Route path="/admin/settings" element={<DashboardFormPage title="Admin Settings" variant="settings" />} />
      </Route>
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
