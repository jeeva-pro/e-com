import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination() {
  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      <button className="btn-secondary h-10 w-10 p-0" aria-label="Previous page"><ChevronLeft size={18} /></button>
      {[1, 2, 3, 4].map((page) => (
        <button key={page} className={`h-10 w-10 rounded-lg text-sm font-semibold transition ${page === 1 ? 'bg-brand-600 text-white' : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'}`}>
          {page}
        </button>
      ))}
      <button className="btn-secondary h-10 w-10 p-0" aria-label="Next page"><ChevronRight size={18} /></button>
    </div>
  );
}
