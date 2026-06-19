import { Link } from 'react-router-dom';
import DataTable from '../../components/ui/DataTable.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';
import { addresses, categories, notifications, orders, products } from '../../data/mockData.js';
import { money } from '../../utils/format.js';

const rowsByType = {
  addresses: addresses.map((address) => ({ id: address.id, label: address.label, name: address.name, line: address.line, phone: address.phone })),
  orders,
  orderDetails: [
    { id: 'Timeline 1', label: 'Order placed', name: 'Jun 15, 2026', line: 'Order accepted by NovaMart', phone: 'Done' },
    { id: 'Timeline 2', label: 'Packed', name: 'Jun 16, 2026', line: 'Vendor prepared shipment', phone: 'Done' },
    { id: 'Timeline 3', label: 'Out for delivery', name: 'Jun 18, 2026', line: 'Courier handoff pending', phone: 'Pending' },
  ],
  notifications: notifications.map((note) => ({ id: note.id, label: note.title, name: note.text, line: note.time, phone: 'Unread' })),
  products: products.map((product) => ({ id: product.id, name: product.name, category: product.category, status: product.stock > 20 ? 'Delivered' : 'Processing', amount: money(product.price) })),
  inventory: products.map((product) => ({ id: product.id, name: product.name, category: product.category, stock: product.stock, status: product.stock > 20 ? 'Delivered' : 'Processing' })),
  coupons: [
    { id: 'MEGA45', name: 'Mega Market Days', category: 'Electronics', status: 'Delivered', amount: '45% off' },
    { id: 'FAST99', name: 'Free Express Shipping', category: 'Logistics', status: 'Processing', amount: '$99 min' },
  ],
  reports: [
    { id: 'RPT-01', name: 'Monthly Sales', category: 'Revenue', status: 'Delivered', amount: '$248.6K' },
    { id: 'RPT-02', name: 'Inventory Risk', category: 'Stock', status: 'Processing', amount: '12 alerts' },
  ],
  payouts: [
    { id: 'PO-2026-06', name: 'June Payout', category: 'Stripe', status: 'Processing', amount: '$42,800' },
    { id: 'PO-2026-05', name: 'May Payout', category: 'Bank', status: 'Delivered', amount: '$39,120' },
  ],
  users: [
    { id: 'USR-01', name: 'Aarav Mehta', category: 'Customer', status: 'Delivered', amount: '$2,840' },
    { id: 'USR-02', name: 'Sarah Chen', category: 'Vendor', status: 'Processing', amount: '$9,420' },
  ],
  vendors: [
    { id: 'VEN-01', name: 'Aurora Official', category: 'Electronics', status: 'Delivered', amount: '$84K' },
    { id: 'VEN-02', name: 'UrbanLoom Studio', category: 'Fashion', status: 'Processing', amount: '$31K' },
  ],
  categories: categories.map((category) => ({ id: category.id, name: category.name, category: 'Department', status: 'Delivered', amount: category.count })),
  payments: [
    { id: 'PAY-2218', name: 'Credit Card', category: 'Captured', status: 'Delivered', amount: '$749' },
    { id: 'PAY-2219', name: 'Wallet', category: 'Review', status: 'Pending', amount: '$249' },
  ],
};

const columnsByType = {
  addresses: [{ key: 'id', label: 'ID' }, { key: 'label', label: 'Label' }, { key: 'name', label: 'Name' }, { key: 'line', label: 'Address' }, { key: 'phone', label: 'Phone' }],
  orderDetails: [{ key: 'id', label: 'Step' }, { key: 'label', label: 'Milestone' }, { key: 'name', label: 'Date' }, { key: 'line', label: 'Details' }, { key: 'phone', label: 'State' }],
  notifications: [{ key: 'id', label: 'ID' }, { key: 'label', label: 'Title' }, { key: 'name', label: 'Message' }, { key: 'line', label: 'Time' }, { key: 'phone', label: 'State' }],
  default: [{ key: 'id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'category', label: 'Category' }, { key: 'status', label: 'Status' }, { key: 'amount', label: 'Amount' }],
  orders: [{ key: 'id', label: 'Order' }, { key: 'customer', label: 'Customer' }, { key: 'product', label: 'Product' }, { key: 'status', label: 'Status' }, { key: 'amount', label: 'Amount' }, { key: 'date', label: 'Date' }],
};

export default function DashboardTablePage({ title, type = 'orders' }) {
  const rows = rowsByType[type] || rowsByType.orders;
  const columns = columnsByType[type] || columnsByType.default;
  return (
    <div className="grid gap-6">
      <SectionHeader title={title} description="Frontend-only management interface with responsive enterprise table patterns." action={(type === 'products') ? <Link className="btn-primary" to="/vendor/products/add">Add Product</Link> : null} />
      <DataTable columns={columns} rows={rows} />
    </div>
  );
}
