import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { UserPlus, ShieldCheck } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err) {
      alert("Registration Failed: User may already exist or check MNNIT proxy.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-emerald-600/20 rounded-full text-emerald-500 mb-4">
            <UserPlus size={40} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Join SplitMint</h1>
          <p className="text-slate-400 mt-2 text-sm text-center">Create your gateway to Karbon Business</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 ml-1">Full Name</label>
            <input 
              type="text" required placeholder="John Doe" 
              className="w-full p-3 rounded-xl bg-slate-800 border-slate-700 text-white"
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 ml-1">Work Email</label>
            <input 
              type="email" required placeholder="name@company.com" 
              className="w-full p-3 rounded-xl bg-slate-800 border-slate-700 text-white"
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1 ml-1">Password</label>
            <input 
              type="password" required placeholder="••••••••" 
              className="w-full p-3 rounded-xl bg-slate-800 border-slate-700 text-white"
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
            />
          </div>
          <button 
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white p-3 rounded-xl font-bold transition-all transform active:scale-95 disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account? <Link to="/" className="text-blue-500 hover:underline">Login here</Link>
        </p>
      </div>
    </div>
  );
}