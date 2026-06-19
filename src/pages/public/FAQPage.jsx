import { faqs } from '../../data/mockData.js';

export default function FAQPage() {
  return <section className="container-page py-12"><h1 className="mb-6 text-3xl font-black">FAQ</h1><div className="grid gap-4">{faqs.map((faq) => <details key={faq.q} className="card p-5" open><summary className="cursor-pointer font-bold">{faq.q}</summary><p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{faq.a}</p></details>)}</div></section>;
}
