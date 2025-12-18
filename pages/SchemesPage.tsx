
import React, { useState } from 'react';
import { Scheme } from '../types';

interface SchemesPageProps {
  schemes: Scheme[];
  addScheme: (scheme: Scheme) => void;
  deleteScheme: (id: string) => void;
  updateScheme: (scheme: Scheme) => void;
}

const SchemesPage: React.FC<SchemesPageProps> = ({ schemes, addScheme, deleteScheme, updateScheme }) => {
  const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newScheme, setNewScheme] = useState<Partial<Scheme>>({ 
    department: 'General', 
    status: 'active',
    eligibility: [],
    requiredDocs: []
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addScheme({
      ...newScheme as Scheme,
      id: `S-${Date.now()}`
    });
    setIsAddModalOpen(false);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingScheme) {
      updateScheme(editingScheme);
      setEditingScheme(null);
    }
  };

  const toggleStatus = (scheme: Scheme) => {
    updateScheme({ ...scheme, status: scheme.status === 'active' ? 'inactive' : 'active' });
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Welfare Schemes</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage central and state government programs.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary text-white font-black py-3 px-8 rounded-2xl flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">add</span>
          New Yojana
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {schemes.map((scheme) => (
          <div key={scheme.id} className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden group hover:border-primary transition-all">
            <div className={`absolute top-0 right-0 w-2 h-full transition-colors ${scheme.status === 'active' ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-4 rounded-2xl transition-colors ${scheme.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-400'}`}>
                <span className="material-symbols-outlined text-[32px]">
                  {scheme.department === 'Housing' ? 'home' : scheme.department === 'Agriculture' ? 'agriculture' : 'account_balance'}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{scheme.name}</h3>
                <p className="text-xs text-gray-400 font-black uppercase tracking-widest mt-1">{scheme.department} Dept</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Benefit</p>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{scheme.benefits}</p>
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Eligibility</p>
                <div className="flex flex-wrap gap-2">
                  {scheme.eligibility.map(e => (
                    <span key={e} className="px-3 py-1 bg-gray-50 dark:bg-gray-700 text-[9px] font-black uppercase tracking-wider text-gray-500 dark:text-gray-400 rounded-lg">{e}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-gray-50 dark:border-gray-700">
              <button 
                onClick={() => toggleStatus(scheme)}
                className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border ${
                  scheme.status === 'active' ? 'border-primary/20 text-primary bg-primary/5' : 'border-gray-200 text-gray-400'
                }`}
              >
                {scheme.status}
              </button>
              <div className="flex gap-2">
                <button onClick={() => setEditingScheme(scheme)} className="p-2 text-gray-400 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                <button 
                  onClick={() => { if(confirm('Delete scheme?')) deleteScheme(scheme.id); }}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editingScheme && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">Edit Yojana Details</h3>
              <button onClick={() => setEditingScheme(null)} className="text-gray-400 hover:text-red-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleEditSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Scheme Name</label>
                  <input required value={editingScheme.name} onChange={e => setEditingScheme({...editingScheme, name: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Department</label>
                  <select value={editingScheme.department} onChange={e => setEditingScheme({...editingScheme, department: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary">
                    <option>Housing</option>
                    <option>Agriculture</option>
                    <option>Health</option>
                    <option>Education</option>
                    <option>Social Welfare</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Key Benefits</label>
                <input required value={editingScheme.benefits} onChange={e => setEditingScheme({...editingScheme, benefits: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Eligibility (Comma separated)</label>
                <input value={editingScheme.eligibility.join(', ')} onChange={e => setEditingScheme({...editingScheme, eligibility: e.target.value.split(',').map(x => x.trim())})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <button type="submit" className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all">
                Update Scheme Info
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-primary text-white flex justify-between items-center">
              <h3 className="text-xl font-black">Register New Yojana</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="hover:bg-white/10 p-1 rounded-full">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Scheme Name</label>
                  <input required onChange={e => setNewScheme({...newScheme, name: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="Scheme Name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Department</label>
                  <select onChange={e => setNewScheme({...newScheme, department: e.target.value})} className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary">
                    <option>General</option>
                    <option>Housing</option>
                    <option>Agriculture</option>
                    <option>Health</option>
                  </select>
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all">
                Add to Database
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchemesPage;
