import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { ShieldCheck } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert("Login Failed: Check your credentials or MNNIT proxy settings.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-blue-600/20 rounded-full text-blue-500 mb-4">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">SplitMint</h1>
          <p className="text-slate-400 mt-2 text-sm text-center">
            Your Gateway to Karbon Business Management
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 ml-1">
              Work Email
            </label>
            <input
              type="email"
              required
              placeholder="name@company.com"
              className="w-full p-3 rounded-xl"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 ml-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full p-3 rounded-xl"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-xl font-bold transition-all transform active:scale-95 disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>

        {/* Register Link */}
        <p className="text-center text-slate-400 text-sm mt-6">
          New to SplitMint?{" "}
          <Link
            to="/register"
            className="text-emerald-500 hover:underline"
          >
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
}
