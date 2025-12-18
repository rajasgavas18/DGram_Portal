
import React, { useState } from 'react';
import { ServiceApplication } from '../types';

interface AdminApplicationsPageProps {
  applications: ServiceApplication[];
  updateStatus: (id: string, status: ServiceApplication['status']) => void;
}

const AdminApplicationsPage: React.FC<AdminApplicationsPageProps> = ({ applications, updateStatus }) => {
  const [filter, setFilter] = useState<ServiceApplication['status'] | 'All'>('All');

  const filtered = filter === 'All' ? applications : applications.filter(a => a.status === filter);

  const getStatusStyle = (status: ServiceApplication['status']) => {
    switch (status) {
      case 'pending': return 'bg-orange-50 text-orange-600 border-orange-200';
      case 'processing': return 'bg-blue-50 text-blue-600 border-blue-200';
      case 'approved': return 'bg-green-50 text-green-600 border-green-200';
      case 'rejected': return 'bg-red-50 text-red-600 border-red-200';
      case 'payment_pending': return 'bg-purple-50 text-purple-600 border-purple-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Service Applications</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage citizen requests for certificates and utilities.</p>
        </div>
        <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
          {['All', 'pending', 'processing', 'approved'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === f ? 'bg-white dark:bg-gray-900 text-primary shadow-sm' : 'text-gray-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700">
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Request Info</th>
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Applicant</th>
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Amount</th>
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</th>
                <th className="px-6 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700">
              {filtered.length > 0 ? filtered.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/50 transition-colors">
                  <td className="px-6 py-5">
                    <p className="font-bold text-gray-900 dark:text-white">{app.serviceName}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{app.id} • {app.date}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-[10px]">
                        {app.applicantName.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{app.applicantName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-black text-gray-900 dark:text-white">
                      {app.amount ? `₹${app.amount}` : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(app.status)}`}>
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      {app.status === 'pending' && (
                        <button 
                          onClick={() => updateStatus(app.id, 'processing')}
                          className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                          title="Start Processing"
                        >
                          <span className="material-symbols-outlined text-[20px]">sync_alt</span>
                        </button>
                      )}
                      {(app.status === 'pending' || app.status === 'processing' || app.status === 'payment_pending') && (
                        <>
                          <button 
                            onClick={() => updateStatus(app.id, 'approved')}
                            className="p-2 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                            title="Approve"
                          >
                            <span className="material-symbols-outlined text-[20px]">check_circle</span>
                          </button>
                          <button 
                            onClick={() => updateStatus(app.id, 'rejected')}
                            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Reject"
                          >
                            <span className="material-symbols-outlined text-[20px]">cancel</span>
                          </button>
                        </>
                      )}
                      {app.status === 'approved' && (
                        <span className="material-symbols-outlined text-green-500">verified</span>
                      )}
                      {app.status === 'rejected' && (
                        <span className="material-symbols-outlined text-red-500">error</span>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-gray-400 font-medium italic">
                    No applications found in this category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminApplicationsPage;
