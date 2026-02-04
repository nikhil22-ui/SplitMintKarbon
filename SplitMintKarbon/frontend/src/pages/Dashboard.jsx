import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
  Plus,
  Users,
  History
} from 'lucide-react';

import AddGroupModal from '../components/AddGroupModal';
import api from '../api/axios';

/* ---------- Reusable Stat Card ---------- */
const StatCard = ({ title, amount, icon: Icon, colorClass }) => (
  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 rounded-lg ${colorClass}`}>
        <Icon size={20} />
      </div>
      <span className="text-slate-500 text-xs font-medium">This Month</span>
    </div>
    <p className="text-slate-400 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold mt-1 tracking-tight">₹{amount}</h3>
  </div>
);

/* ---------- Dashboard ---------- */
export default function Dashboard() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [groups, setGroups] = useState([]);
  const [expenses, setExpenses] = useState([]);

  // Fetch groups and expenses on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const groupRes = await api.get('/groups');
        setGroups(groupRes.data);

        if (groupRes.data.length > 0) {
          const expRes = await api.get(
            `/expenses/${groupRes.data[0]._id}`
          );
          setExpenses(expRes.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold">SplitMint Overview</h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your corporate splits and settlements.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl font-bold transition-all"
        >
          <Plus size={18} /> New Group
        </button>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <StatCard
          title="Total Spent"
          amount="14,250"
          icon={DollarSign}
          colorClass="bg-blue-500/10 text-blue-500"
        />
        <StatCard
          title="Net Owed to You"
          amount="3,800"
          icon={ArrowUpRight}
          colorClass="bg-emerald-500/10 text-emerald-500"
        />
        <StatCard
          title="Total You Owe"
          amount="1,120"
          icon={ArrowDownLeft}
          colorClass="bg-rose-500/10 text-rose-500"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Groups Section */}
        <section className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Users className="text-blue-500" size={20} />
            <h2 className="text-lg font-bold">Active Groups</h2>
          </div>

          {groups.length === 0 ? (
            <p className="text-slate-500 text-sm text-center py-6">
              No groups created yet.
            </p>
          ) : (
            <div className="space-y-4">
              {groups.map((group) => (
                <div
                  key={group._id}
                  onClick={() => navigate(`/group/${group._id}`)}
                  className="p-4 bg-slate-950 rounded-xl border border-slate-800 hover:border-blue-500/50 cursor-pointer transition-all flex justify-between items-center"
                >
                  <span className="font-medium">{group.name}</span>
                  <span className="text-xs text-slate-500 font-mono">
                    {group.participants.length} Members
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Activity Section */}
        <section className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <div className="flex items-center gap-3 mb-6">
            <History className="text-blue-500" size={20} />
            <h2 className="text-lg font-bold">Recent Activity</h2>
          </div>

          <div className="space-y-3">
            {expenses.length > 0 ? (
              expenses.map((exp) => (
                <div
                  key={exp._id}
                  className="flex justify-between items-center p-3 bg-slate-950 rounded-lg border border-slate-800/50"
                >
                  <div>
                    <p className="font-medium">{exp.description}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(exp.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-emerald-500 font-bold">
                    ₹{exp.amount}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-sm text-center py-10">
                No recent transactions found.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Add Group Modal */}
      <AddGroupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGroupAdded={(newGroup) =>
          setGroups((prev) => [...prev, newGroup])
        }
      />
    </div>
  );
}
