import { useState } from 'react';

export default function ProductGallery({ product }) {
  const [active, setActive] = useState(product.gallery?.[0] || product.image);

  return (
    <div className="grid gap-3">
      <div className="aspect-square overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
        <img src={active} alt={product.name} className="h-full w-full object-cover transition duration-500 hover:scale-110" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {(product.gallery || [product.image]).map((image) => (
          <button key={image} onClick={() => setActive(image)} className={`aspect-square overflow-hidden rounded-lg border-2 ${active === image ? 'border-brand-600' : 'border-transparent'}`}>
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
