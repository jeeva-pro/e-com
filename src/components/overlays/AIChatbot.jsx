import { Bot, Mic, SendHorizontal, X } from 'lucide-react';
import { useState } from 'react';

export default function AIChatbot() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {open && (
        <div className="mb-3 w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between bg-slate-950 p-4 text-white dark:bg-white dark:text-slate-950">
            <div className="flex items-center gap-2"><Bot size={18} /><strong>Nova AI</strong></div>
            <button onClick={() => setOpen(false)} aria-label="Close chatbot"><X size={18} /></button>
          </div>
          <div className="space-y-3 p-4 text-sm">
            <div className="max-w-[85%] rounded-lg bg-slate-100 p-3 dark:bg-slate-900">Tell me what you are shopping for and I will suggest matching products.</div>
            <div className="ml-auto max-w-[85%] rounded-lg bg-brand-600 p-3 text-white">Show me premium tech deals.</div>
          </div>
          <div className="flex items-center gap-2 border-t border-slate-200 p-3 dark:border-slate-800">
            <button className="btn-secondary h-10 w-10 p-0" aria-label="Voice input"><Mic size={17} /></button>
            <input className="soft-input py-2" placeholder="Ask Nova AI" />
            <button className="btn-primary h-10 w-10 p-0" aria-label="Send"><SendHorizontal size={17} /></button>
          </div>
        </div>
      )}
      <button className="btn-primary h-12 w-12 rounded-full p-0 shadow-soft" onClick={() => setOpen((value) => !value)} aria-label="Open AI chatbot"><Bot size={22} /></button>
    </div>
  );
}
