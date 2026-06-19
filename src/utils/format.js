export const money = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

export const discount = (price, mrp) => Math.round(((mrp - price) / mrp) * 100);

export const statusTone = (status) => {
  const tones = {
    Delivered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    Shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    Processing: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    Pending: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  };
  return tones[status] || tones.Pending;
};
