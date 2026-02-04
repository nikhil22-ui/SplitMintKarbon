import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { Trash2, Plus, ArrowLeft, Receipt } from 'lucide-react';
import AddExpenseModal from '../components/AddExpenseModal';

export default function GroupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [groupRes, expenseRes] = await Promise.all([
          api.get(`/groups/${id}`),
          api.get(`/expenses/group/${id}`)
        ]);
        setGroup(groupRes.data);
        setExpenses(expenseRes.data);
      } catch (err) { navigate('/dashboard'); }
    };
    fetchDetails();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Delete this group and all its history?")) {
      await api.delete(`/groups/${id}`);
      navigate('/dashboard');
    }
  };

  if (!group) return <div className="p-10 text-center">Loading Group...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-slate-400 hover:text-white">
            <ArrowLeft size={20} /> Back to Dashboard
          </button>
          <button onClick={handleDelete} className="p-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all">
            <Trash2 size={20} />
          </button>
        </header>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-bold">{group.name}</h1>
            <p className="text-slate-400 mt-2">{group.participants.length} Members involved</p>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl font-bold flex items-center gap-2">
            <Plus size={20} /> Add Expense
          </button>
        </div>

        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Receipt className="text-blue-500" /> Transaction History
          </h2>
          {expenses.length === 0 ? (
            <div className="bg-slate-900/50 border border-dashed border-slate-800 p-20 rounded-3xl text-center text-slate-500">
              No expenses recorded yet.
            </div>
          ) : (
            expenses.map(exp => (
              <div key={exp._id} className="bg-slate-900 p-5 rounded-2xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-lg">{exp.description}</h3>
                  <p className="text-slate-500 text-sm">{new Date(exp.date).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-mono font-bold text-emerald-500">₹{exp.amount}</p>
                  <p className="text-xs text-slate-400">Split equally</p>
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      <AddExpenseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        groupId={id} 
        participants={group.participants}
        onExpenseAdded={(newExp) => setExpenses([newExp, ...expenses])}
      />
    </div>
  );
}