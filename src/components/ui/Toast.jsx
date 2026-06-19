import { CheckCircle2, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { clearToast } from '../../features/ui/uiSlice.js';

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector((state) => state.ui.toast);

  if (!toast) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <CheckCircle2 className="text-emerald-500" size={22} />
      <div className="min-w-0">
        <p className="text-sm font-bold">{toast.title}</p>
        <p className="text-xs text-slate-600 dark:text-slate-300">{toast.text}</p>
      </div>
      <button onClick={() => dispatch(clearToast())} aria-label="Dismiss toast"><X size={16} /></button>
    </div>
  );
}
