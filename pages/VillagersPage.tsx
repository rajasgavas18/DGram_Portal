
import React, { useState } from 'react';
import { Villager } from '../types';

interface VillagersPageProps {
  villagers: Villager[];
  addVillager: (v: Villager) => void;
  updateVillager: (v: Villager) => void;
}

const VillagersPage: React.FC<VillagersPageProps> = ({ villagers, addVillager, updateVillager }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [wardFilter, setWardFilter] = useState<number | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVillager, setEditingVillager] = useState<Villager | null>(null);
  const [formData, setFormData] = useState<Partial<Villager>>({ ward: 1, status: 'verified' });

  const filtered = villagers.filter(v => 
    (v.name.toLowerCase().includes(searchTerm.toLowerCase()) || v.aadhaar.includes(searchTerm)) &&
    (wardFilter === 'All' || v.ward === wardFilter)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingVillager) {
      updateVillager({ ...editingVillager, ...formData } as Villager);
    } else {
      addVillager({
        ...formData,
        id: `V-${Date.now()}`,
      } as Villager);
    }
    setIsModalOpen(false);
    setEditingVillager(null);
    setFormData({ ward: 1, status: 'verified' });
  };

  const handleEdit = (v: Villager) => {
    setEditingVillager(v);
    setFormData({ name: v.name, aadhaar: v.aadhaar, ward: v.ward, contact: v.contact, status: v.status });
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Villager Directory</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage and verify resident records for Rampur.</p>
        </div>
        <button 
          onClick={() => { setEditingVillager(null); setFormData({ward:1, status:'verified'}); setIsModalOpen(true); }}
          className="bg-primary text-white font-black py-3 px-8 rounded-2xl flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">person_add</span>
          Add Resident
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          <input 
            type="text" 
            placeholder="Search by name or Aadhaar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary outline-none" 
          />
        </div>
        <select 
          value={wardFilter}
          onChange={(e) => setWardFilter(e.target.value === 'All' ? 'All' : parseInt(e.target.value))}
          className="w-full md:w-48 py-3 rounded-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 outline-none focus:ring-2 focus:ring-primary font-bold text-sm"
        >
          <option value="All">All Wards</option>
          <option value="1">Ward 1</option>
          <option value="2">Ward 2</option>
          <option value="3">Ward 3</option>
          <option value="4">Ward 4</option>
          <option value="5">Ward 5</option>
        </select>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Resident Name</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Aadhaar</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Ward</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                        {v.name.charAt(0)}
                      </div>
                      <span className="font-bold text-sm text-gray-900 dark:text-white">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400">{v.aadhaar}</td>
                  <td className="px-6 py-4 text-xs font-black text-gray-700 dark:text-gray-300">W-{v.ward}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${v.status === 'verified' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-orange-50 text-orange-600 border border-orange-100'}`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleEdit(v)} className="p-2 text-gray-400 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[22px]">edit</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">{editingVillager ? 'Edit Resident' : 'New Resident Registration'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Full Name</label>
                <input required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="Enter name as per Aadhaar" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Aadhaar Number</label>
                  <input required maxLength={12} value={formData.aadhaar || ''} onChange={e => setFormData({...formData, aadhaar: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="12 digit ID" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Ward Number</label>
                  <select value={formData.ward} onChange={e => setFormData({...formData, ward: parseInt(e.target.value)})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>Ward {n}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Contact Number</label>
                  <input required value={formData.contact || ''} onChange={e => setFormData({...formData, contact: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="10-digit mobile" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Verification Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                    <option value="verified">Verified</option>
                    <option value="pending">Pending Approval</option>
                  </select>
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-green-600 transition-all mt-4">
                {editingVillager ? 'Update Resident Record' : 'Register Resident'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VillagersPage;
