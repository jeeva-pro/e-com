import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <section className="grid min-h-screen place-items-center bg-slate-950 p-6 text-center text-white"><div><p className="text-8xl font-black">404</p><h1 className="mt-4 text-3xl font-black">Page not found</h1><p className="mt-3 text-slate-300">The page you are looking for is not available.</p><Link to="/" className="btn-primary mt-6">Back to NovaMart</Link></div></section>;
}
