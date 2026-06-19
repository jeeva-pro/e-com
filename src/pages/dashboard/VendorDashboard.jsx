import { dashboardStats, orders, products } from '../../data/mockData.js';
import StatCard from '../../components/dashboard/StatCard.jsx';
import { OrdersChart, RevenueChart } from '../../components/dashboard/Charts.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';

export default function VendorDashboard() {
  const productRows = products.slice(0, 5).map((product) => ({ id: product.id, name: product.name, stock: product.stock, status: product.stock > 20 ? 'Delivered' : 'Processing', amount: `$${product.price}` }));
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{dashboardStats.map((stat) => <StatCard key={stat.label} stat={stat} />)}</div>
      <div className="grid gap-6 xl:grid-cols-2"><RevenueChart /><OrdersChart /></div>
      <SectionHeader title="Top Selling Products" />
      <DataTable columns={[{ key: 'id', label: 'SKU' }, { key: 'name', label: 'Product' }, { key: 'stock', label: 'Stock' }, { key: 'status', label: 'Health' }, { key: 'amount', label: 'Price' }]} rows={productRows} />
      <SectionHeader title="Recent Orders" />
      <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'customer', label: 'Customer' }, { key: 'product', label: 'Product' }, { key: 'status', label: 'Status' }, { key: 'amount', label: 'Amount' }]} rows={orders} />
    </div>
  );
}
