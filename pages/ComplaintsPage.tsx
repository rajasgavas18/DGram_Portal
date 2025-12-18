
import React, { useState } from 'react';
import { Complaint } from '../types';

interface ComplaintsPageProps {
  complaints: Complaint[];
  updateStatus: (id: string, status: Complaint['status'], remarks?: string) => void;
}

const ComplaintsPage: React.FC<ComplaintsPageProps> = ({ complaints, updateStatus }) => {
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [remarks, setRemarks] = useState('');

  const getStatusStyle = (status: Complaint['status']) => {
    switch (status) {
      case 'pending': return 'bg-red-50 text-red-600 border-red-200';
      case 'in-progress': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'resolved': return 'bg-green-50 text-green-600 border-green-200';
    }
  };

  const handleResolve = () => {
    if (!selectedComplaint) return;
    updateStatus(selectedComplaint.id, 'resolved', remarks);
    setSelectedComplaint(null);
    setRemarks('');
  };

  return (
    <div className="p-8 space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Grievance Redressal</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Resident feedback and issue tracking.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">ID / Date</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Resident</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Issue</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {complaints.map((cmp) => (
                <tr key={cmp.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-xs text-gray-900 dark:text-white">{cmp.id}</p>
                    <p className="text-[10px] text-gray-400">{cmp.date}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-gray-700 dark:text-gray-300">{cmp.villagerName}</td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-black text-primary uppercase tracking-tighter mb-1">{cmp.category}</p>
                    <p className="text-xs text-gray-500 line-clamp-1">{cmp.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(cmp.status)}`}>
                      {cmp.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {cmp.status === 'pending' && (
                        <button 
                          onClick={() => updateStatus(cmp.id, 'in-progress')}
                          className="px-3 py-1.5 bg-blue-600 text-white text-[9px] font-black uppercase rounded-lg shadow-md"
                        >
                          Work Start
                        </button>
                      )}
                      {cmp.status !== 'resolved' && (
                        <button 
                          onClick={() => setSelectedComplaint(cmp)}
                          className="px-3 py-1.5 bg-primary text-white text-[9px] font-black uppercase rounded-lg shadow-md"
                        >
                          Resolve
                        </button>
                      )}
                      {cmp.status === 'resolved' && (
                        <span className="material-symbols-outlined text-green-500">verified</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedComplaint && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-primary text-white">
              <h3 className="text-xl font-black">Resolve Complaint</h3>
              <button onClick={() => setSelectedComplaint(null)} className="hover:bg-black/10 p-1 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Issue Details</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{selectedComplaint.description}</p>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Resolution Remarks</label>
                <textarea 
                  required
                  rows={3}
                  value={remarks}
                  onChange={e => setRemarks(e.target.value)}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="Describe how the issue was solved..."
                />
              </div>
              <button onClick={handleResolve} className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all">
                Mark as Resolved
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ComplaintsPage;
