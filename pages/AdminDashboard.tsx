
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Complaint, Scheme, ServiceApplication, Notice } from '../types';
import { Link, useNavigate } from 'react-router-dom';

interface AdminDashboardProps {
  complaints: Complaint[];
  schemes: Scheme[];
  applications: ServiceApplication[];
  notices: Notice[];
  logs: {id: string, action: string, detail: string, time: string}[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ complaints, schemes, applications, notices, logs }) => {
  const navigate = useNavigate();
  const [isExporting, setIsExporting] = useState(false);

  const data = [
    { name: 'Jan', requests: 45, resolved: 38 },
    { name: 'Feb', requests: 52, resolved: 42 },
    { name: 'Mar', requests: 48, resolved: 45 },
    { name: 'Apr', requests: 61, resolved: 55 },
    { name: 'May', requests: 55, resolved: 52 },
    { name: 'Jun', requests: 70, resolved: 65 },
  ];

  const metrics = [
    { label: 'Total Notices', value: notices.length, icon: 'campaign', color: 'blue', path: '/admin/notices' },
    { label: 'Active Complaints', value: complaints.filter(c => c.status !== 'resolved').length, icon: 'report_problem', color: 'red', path: '/admin/complaints' },
    { label: 'Live Schemes', value: schemes.filter(s => s.status === 'active').length, icon: 'assignment', color: 'green', path: '/admin/schemes' },
    { label: 'Service Requests', value: applications.filter(a => a.status === 'pending').length, icon: 'description', color: 'orange', path: '/admin/applications' },
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      const csvHeader = "Metric, Count\n";
      const csvData = metrics.map(m => `${m.label}, ${m.value}`).join("\n");
      const blob = new Blob([csvHeader + csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Panchayat_Status_Report_${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Admin Console</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Monitoring systems and village operations.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={handleExport}
             disabled={isExporting}
             className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:border-primary transition-all flex items-center gap-2 shadow-sm"
           >
             <span className="material-symbols-outlined text-[18px]">{isExporting ? 'sync' : 'download'}</span>
             {isExporting ? 'Generating...' : 'Export Global Report'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m) => (
          <Link key={m.label} to={m.path} className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-primary transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className={`p-4 rounded-2xl bg-${m.color}-50 text-${m.color}-600`}>
                <span className="material-symbols-outlined text-[28px]">{m.icon}</span>
              </div>
              <span className="material-symbols-outlined text-gray-200 group-hover:text-primary transition-colors">arrow_forward</span>
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{m.label}</p>
            <p className="text-3xl font-black text-gray-900 dark:text-white">{m.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-8">System Analytics (MTD)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="requests" fill="#17cf63" radius={[6, 6, 0, 0]} barSize={28} />
                <Bar dataKey="resolved" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Recent System Activity</h3>
          <div className="space-y-6 flex-1 overflow-y-auto pr-2">
            {logs.map((act) => (
              <div key={act.id} className="flex gap-4 group animate-slide-up">
                <div className="w-1 bg-gray-100 dark:bg-gray-700 group-hover:bg-primary rounded-full transition-colors"></div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">{act.action}</p>
                    <span className="text-[10px] text-gray-400 font-bold">• {act.time}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{act.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate('/admin/applications')}
            className="w-full mt-10 py-4 bg-gray-50 dark:bg-gray-900 text-gray-500 font-bold rounded-2xl hover:bg-primary hover:text-white transition-all text-xs uppercase tracking-widest shadow-sm"
          >
            Review All Requests
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
