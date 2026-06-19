import { Link } from 'react-router-dom';
import { dashboardStats, orders, products } from '../../data/mockData.js';
import StatCard from '../../components/dashboard/StatCard.jsx';
import { OrdersChart, RevenueChart } from '../../components/dashboard/Charts.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';

export default function CustomerDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{dashboardStats.map((stat) => <StatCard key={stat.label} stat={stat} />)}</div>
      <div className="grid gap-6 xl:grid-cols-2"><RevenueChart /><OrdersChart /></div>
      <SectionHeader title="Recent Orders" action={<Link to="/dashboard/orders" className="btn-secondary">View all</Link>} />
      <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'product', label: 'Product' }, { key: 'status', label: 'Status' }, { key: 'amount', label: 'Amount' }, { key: 'date', label: 'Date' }]} rows={orders} />
      <SectionHeader title="Recommended Products" />
      <ProductGrid products={products.slice(0, 4)} />
    </div>
  );
}
