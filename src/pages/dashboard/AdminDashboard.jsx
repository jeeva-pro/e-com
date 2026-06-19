import { dashboardStats, orders } from '../../data/mockData.js';
import StatCard from '../../components/dashboard/StatCard.jsx';
import { OrdersChart, RevenueChart } from '../../components/dashboard/Charts.jsx';
import DataTable from '../../components/ui/DataTable.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';

export default function AdminDashboard() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{dashboardStats.map((stat) => <StatCard key={stat.label} stat={stat} />)}</div>
      <div className="grid gap-6 xl:grid-cols-2"><RevenueChart /><OrdersChart /></div>
      <SectionHeader title="Platform Orders" />
      <DataTable columns={[{ key: 'id', label: 'Order' }, { key: 'customer', label: 'Customer' }, { key: 'product', label: 'Product' }, { key: 'status', label: 'Status' }, { key: 'amount', label: 'Amount' }, { key: 'date', label: 'Date' }]} rows={orders} />
    </div>
  );
}
