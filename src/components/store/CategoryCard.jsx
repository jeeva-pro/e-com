import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  const Icon = category.icon;
  return (
    <Link to={`/categories?type=${category.id}`} className="card group overflow-hidden">
      <div className="relative h-36 overflow-hidden">
        <img src={category.image} alt={category.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 backdrop-blur"><Icon size={18} /></span>
          <div>
            <p className="font-bold">{category.name}</p>
            <p className="text-xs text-white/80">{category.count} products</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
