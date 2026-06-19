export default function StatCard({ stat }) {
  const Icon = stat.icon;
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Icon size={20} /></span>
        <span className={`text-sm font-bold ${stat.change.startsWith('+') ? 'text-emerald-600' : 'text-market-coral'}`}>{stat.change}</span>
      </div>
      <p className="mt-5 text-sm text-slate-500">{stat.label}</p>
      <p className="mt-1 text-2xl font-black">{stat.value}</p>
    </div>
  );
}
