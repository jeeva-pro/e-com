import { Link } from 'react-router-dom';

export default function BrandCard({ brand }) {
  return (
    <Link to={`/brands/${brand.id}`} className="card flex items-center gap-4 p-4 hover:-translate-y-1">
      <div className={`grid h-14 w-14 place-items-center rounded-lg text-xl font-black text-white ${brand.color}`}>{brand.logo}</div>
      <div>
        <p className="font-bold">{brand.name}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{brand.followers} followers</p>
      </div>
      <span className="ml-auto badge bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">{brand.score}</span>
    </Link>
  );
}
