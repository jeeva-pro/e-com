import { offers, products } from '../../data/mockData.js';
import ProductGrid from '../../components/store/ProductGrid.jsx';
import SectionHeader from '../../components/ui/SectionHeader.jsx';

export default function OffersPage() {
  return (
    <section className="container-page py-8">
      <SectionHeader title="Offers & Coupons" description="Coupon UI with discount banners and high-converting product promotions." />
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {offers.map((offer) => {
          const Icon = offer.icon;
          return (
            <div key={offer.code} className="card flex items-center gap-4 p-5">
              <span className="grid h-14 w-14 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><Icon /></span>
              <div className="flex-1"><p className="font-bold">{offer.title}</p><p className="text-sm text-slate-500">{offer.detail}</p></div>
              <span className="rounded-lg border border-dashed border-brand-300 px-3 py-2 text-sm font-black text-brand-700 dark:text-brand-100">{offer.code}</span>
            </div>
          );
        })}
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
