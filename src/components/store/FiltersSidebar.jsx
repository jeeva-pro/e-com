import { SlidersHorizontal, Star } from 'lucide-react';
import { categories, brands } from '../../data/mockData.js';

export default function FiltersSidebar() {
  return (
    <aside className="card h-fit p-5 lg:sticky lg:top-24">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-bold">Filters</h3>
        <SlidersHorizontal size={18} className="text-slate-500" />
      </div>
      <div className="space-y-6">
        <div>
          <p className="mb-3 text-sm font-bold">Category</p>
          <div className="space-y-2">
            {categories.slice(0, 5).map((category) => (
              <label key={category.id} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600" />
                {category.name}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold">Price Range</p>
          <input type="range" min="50" max="1500" defaultValue="900" className="w-full accent-brand-600" />
          <div className="mt-2 flex justify-between text-xs text-slate-500"><span>$50</span><span>$1500</span></div>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold">Rating</p>
          {[5, 4, 3].map((rating) => (
            <label key={rating} className="mb-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <input type="radio" name="rating" className="text-brand-600" />
              <span className="inline-flex items-center gap-1">{rating}<Star size={14} className="fill-amber-400 text-amber-400" /> & up</span>
            </label>
          ))}
        </div>
        <div>
          <p className="mb-3 text-sm font-bold">Brands</p>
          {brands.map((brand) => (
            <label key={brand.id} className="mb-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600" />
              {brand.name}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
