export default function SectionHeader({ eyebrow, title, action, description }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-100">{eyebrow}</p>}
        <h2 className="text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>}
      </div>
      {action}
    </div>
  );
}
