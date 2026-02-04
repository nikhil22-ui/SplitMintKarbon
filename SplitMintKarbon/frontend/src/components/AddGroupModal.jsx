import { useState } from 'react';
import api from '../api/axios';
import { X, UserPlus } from 'lucide-react';

export default function AddGroupModal({ isOpen, onClose, onGroupAdded }) {
  const [name, setName] = useState('');
  const [participants, setParticipants] = useState([{ name: '', email: '' }]);

  const addParticipantField = () => {
    if (participants.length < 3) {
      setParticipants([...participants, { name: '', email: '' }]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/groups', { name, participants });
      onGroupAdded(res.data);
      onClose();
    } catch (err) {
      alert("Error creating group - check your MNNIT proxy connection.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-2xl p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Create New Group</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase">Group Name</label>
            <input required className="w-full p-3 mt-1 rounded-xl" value={name} onChange={(e)=>setName(e.target.value)} placeholder="e.g. Marketing Trip" />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase">Participants (Max 3)</label>
            {participants.map((p, i) => (
              <div key={i} className="flex gap-2">
                <input required className="flex-1 p-2 rounded-lg text-sm" placeholder="Name" value={p.name} onChange={(e) => {
                  const newP = [...participants];
                  newP[i].name = e.target.value;
                  setParticipants(newP);
                }} />
              </div>
            ))}
            {participants.length < 3 && (
              <button type="button" onClick={addParticipantField} className="text-xs text-blue-500 flex items-center gap-1 hover:underline">
                <UserPlus size={14}/> Add another participant
              </button>
            )}
          </div>

          <button className="w-full bg-blue-600 p-3 rounded-xl font-bold mt-4 hover:bg-blue-500 transition-all">
            Create Group
          </button>
        </form>
      </div>
    </div>
  );
}