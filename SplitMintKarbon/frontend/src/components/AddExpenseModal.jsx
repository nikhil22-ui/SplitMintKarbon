import { useState } from 'react';
import api from '../api/axios';
import { X } from 'lucide-react';

export default function AddExpenseModal({ isOpen, onClose, groupId, participants, onExpenseAdded }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    splitType: 'equal'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // We pass the participants so the backend can calculate the splitDetails array
      const res = await api.post('/expenses', {
        ...formData,
        groupId,
        participants: participants.map(p => p._id || p.name) // Use IDs if registered, names if not
      });
      onExpenseAdded(res.data);
      onClose();
    } catch (err) {
      alert("Error adding expense. Check your proxy settings.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Add Expense</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            required placeholder="Description (e.g. Dinner)" 
            className="w-full p-3 rounded-xl bg-slate-800"
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
          <input 
            required type="number" placeholder="Amount (₹)" 
            className="w-full p-3 rounded-xl bg-slate-800"
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
          />
          <p className="text-xs text-slate-500 italic">This will be split equally among {participants.length} members.</p>
          
          <button className="w-full bg-blue-600 p-3 rounded-xl font-bold hover:bg-blue-500 transition-all">
            Save Expense
          </button>
        </form>
      </div>
    </div>
  );
}