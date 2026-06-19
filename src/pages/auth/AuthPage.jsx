import { ArrowLeft, Building2, Mail, ShieldCheck, Store, UserRound } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

const content = {
  login: { title: 'Welcome back', text: 'Sign in to manage orders, wishlist, and marketplace settings.', cta: 'Login', alt: 'Create account', altTo: '/register' },
  register: { title: 'Create your account', text: 'Start shopping and managing your NovaMart profile.', cta: 'Register', alt: 'Already registered?', altTo: '/login' },
  forgot: { title: 'Reset password', text: 'Enter your email to receive a password reset flow UI.', cta: 'Send reset link', alt: 'Back to login', altTo: '/login' },
  otp: { title: 'Verify OTP', text: 'Enter the six digit code sent to your email or phone.', cta: 'Verify account', alt: 'Back to login', altTo: '/login' },
};

const roles = {
  customer: {
    label: 'Customer',
    email: 'customer@novamart.dev',
    path: '/dashboard',
    icon: UserRound,
  },
  vendor: {
    label: 'Vendor',
    email: 'vendor@novamart.dev',
    path: '/vendor',
    icon: Store,
  },
  admin: {
    label: 'Admin',
    email: 'admin@novamart.dev',
    path: '/admin',
    icon: Building2,
  },
};

export default function AuthPage({ type = 'login', defaultRole = 'customer' }) {
  const page = content[type];
  const navigate = useNavigate();
  const [role, setRole] = useState(defaultRole);
  const activeRole = roles[role] || roles.customer;

  const handleSubmit = (event) => {
    event.preventDefault();

    if (type === 'login') {
      navigate(activeRole.path);
      return;
    }

    if (type === 'register') {
      navigate('/otp-verification');
      return;
    }

    if (type === 'forgot') {
      navigate('/otp-verification');
    }
  };

  return (
    <main className="grid min-h-screen bg-slate-950 text-white lg:grid-cols-[0.9fr_1.1fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <img src="https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=1600&q=80" alt="Marketplace authentication" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-slate-950/50" />
        <div className="relative flex h-full flex-col justify-between p-10">
          <Link to="/" className="flex items-center gap-2 text-sm font-bold"><ArrowLeft size={18} /> NovaMart</Link>
          <div>
            <p className="badge bg-white/15 text-white">Frontend auth UI only</p>
            <h1 className="mt-4 text-5xl font-black">Secure, polished account experience.</h1>
          </div>
        </div>
      </section>
      <section className="grid place-items-center p-6">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-lg border border-white/10 bg-white p-6 text-slate-950 shadow-soft dark:bg-slate-900 dark:text-white">
          <div className="mb-6 grid h-12 w-12 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-100"><ShieldCheck /></div>
          <h1 className="text-3xl font-black">{page.title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{page.text}</p>
          <div className="mt-6 grid gap-4">
            {type === 'login' && (
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(roles).map(([key, item]) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setRole(key)}
                      className={`grid min-h-20 place-items-center gap-2 rounded-lg border px-2 py-3 text-xs font-bold transition ${role === key ? 'border-brand-500 bg-brand-50 text-brand-700 ring-4 ring-brand-100 dark:border-brand-300 dark:bg-brand-500/15 dark:text-brand-100 dark:ring-brand-700/30' : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800'}`}
                    >
                      <Icon size={20} />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
            {type === 'register' && <input className="soft-input" placeholder="Full name" />}
            {type !== 'otp' ? (
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 dark:border-slate-800"><Mail size={18} className="text-slate-400" /><input className="w-full bg-transparent text-sm outline-none" placeholder="Email address" defaultValue={type === 'login' ? activeRole.email : ''} /></div>
            ) : (
              <div className="grid grid-cols-6 gap-2">{Array.from({ length: 6 }).map((_, index) => <input key={index} className="soft-input px-0 text-center text-lg font-black" maxLength="1" />)}</div>
            )}
            {(type === 'login' || type === 'register') && <input className="soft-input" placeholder="Password" type="password" defaultValue={type === 'login' ? 'password123' : ''} />}
            {type === 'login' && <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500 dark:bg-slate-950 dark:text-slate-400">Demo login opens the {activeRole.label.toLowerCase()} dashboard.</p>}
            <button className="btn-primary w-full">{page.cta}</button>
          </div>
          <div className="mt-5 flex items-center justify-between text-sm">
            <Link to={page.altTo} className="font-semibold text-brand-600 dark:text-brand-100">{page.alt}</Link>
            {type === 'login' && <Link to="/forgot-password" className="text-slate-500">Forgot password?</Link>}
          </div>
        </form>
      </section>
    </main>
  );
}
