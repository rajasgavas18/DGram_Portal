
import React, { useState } from 'react';
import { translations, Language } from '../i18n';
import { DevelopmentProject } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as ReTooltip } from 'recharts';

interface DevelopmentWorksPageProps {
  language: Language;
  projects: DevelopmentProject[];
}

const DevelopmentWorksPage: React.FC<DevelopmentWorksPageProps> = ({ language, projects }) => {
  const t = translations[language].development;
  const [filter, setFilter] = useState<'All' | 'Ongoing' | 'Completed'>('All');
  const [selectedExpenditure, setSelectedExpenditure] = useState<DevelopmentProject | null>(null);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [auditForm, setAuditForm] = useState({ date: '', time: '', topic: 'Quality Audit' });
  const [isSubmittingAudit, setIsSubmittingAudit] = useState(false);

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.status === filter);

  const stats = [
    { label: t.stats.total, value: projects.length.toString(), icon: 'rocket_launch' },
    { label: t.stats.funds, value: '₹25.2 Lakhs', icon: 'currency_rupee' },
    { label: t.stats.completed, value: projects.filter(p => p.status === 'Completed').length.toString(), icon: 'check_circle' },
  ];

  const handleAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingAudit(true);
    setTimeout(() => {
      setIsSubmittingAudit(false);
      setIsAuditModalOpen(false);
      alert(language === 'Hindi' ? "समीक्षा अपॉइंटमेंट सफलतापूर्वक निर्धारित किया गया!" : "Audit review appointment scheduled successfully!");
    }, 1500);
  };

  const getExpenditureData = (project: DevelopmentProject) => {
    if (!project.expenditure) return [];
    return [
      { name: 'Labor', value: project.expenditure.labor, color: '#17cf63' },
      { name: 'Material', value: project.expenditure.material, color: '#ff9933' },
      { name: 'Logistics', value: project.expenditure.logistics, color: '#3b82f6' },
      { name: 'Other', value: project.expenditure.other, color: '#94a3b8' },
    ];
  };

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative h-[450px] flex items-center justify-center text-center p-8 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=1200&q=80" 
            alt="Construction" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl">
            <span className="material-symbols-outlined text-[16px]">verified_user</span>
            Citizen Accountability
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white leading-tight tracking-tight drop-shadow-2xl">{t.title}</h1>
          <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto font-medium">{t.subtitle}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white dark:bg-gray-800 p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm flex items-center gap-6 group hover:border-primary transition-all">
              <div className="size-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <span className="material-symbols-outlined text-[32px]">{stat.icon}</span>
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-700 pb-8">
          <div className="flex gap-2 p-1.5 bg-gray-100 dark:bg-gray-800 rounded-2xl w-full md:w-auto">
            {['All', 'Ongoing', 'Completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`flex-1 md:px-8 py-3 rounded-xl text-sm font-bold transition-all ${
                  filter === f ? 'bg-white dark:bg-gray-900 text-primary shadow-md' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                }`}
              >
                {f === 'Ongoing' ? t.ongoing : f === 'Completed' ? t.completed : 'All Works'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white dark:bg-gray-800 rounded-[3rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm hover:shadow-2xl transition-all group flex flex-col">
              <div className="relative h-[300px] flex overflow-hidden">
                {project.afterImage ? (
                  <>
                    <div className="relative flex-1">
                      <img src={project.beforeImage} alt="Before" className="w-full h-full object-cover" />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-[10px] font-black uppercase rounded-lg backdrop-blur-sm">{t.before}</div>
                    </div>
                    <div className="relative flex-1 border-l-2 border-white dark:border-gray-800 shadow-2xl z-10">
                      <img src={project.afterImage} alt="After" className="w-full h-full object-cover" />
                      <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-white text-[10px] font-black uppercase rounded-lg shadow-lg">{t.after}</div>
                    </div>
                  </>
                ) : (
                  <div className="relative w-full">
                    <img src={project.beforeImage} alt="Ongoing" className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 text-white text-[10px] font-black uppercase rounded-lg backdrop-blur-sm">Site Photo</div>
                  </div>
                )}
                <div className="absolute bottom-4 left-6 z-20">
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-lg ${project.status === 'Completed' ? 'bg-green-500' : 'bg-orange-500'}`}>
                    {project.status === 'Completed' ? t.completed : t.ongoing}
                  </span>
                </div>
              </div>

              <div className="p-8 space-y-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2">{project.name}</h3>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest bg-gray-100 dark:bg-gray-700 text-gray-500 px-2 py-1 rounded">{project.category}</span>
                      <span className="text-xs font-bold text-primary">{project.id}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{t.budget}</p>
                    <p className="text-xl font-black text-gray-900 dark:text-white">{project.budget}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed flex-1">{project.description}</p>
                <button 
                  onClick={() => setSelectedExpenditure(project)}
                  className="w-full py-4 bg-gray-50 dark:bg-gray-900 hover:bg-primary hover:text-white text-gray-500 dark:text-gray-400 font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">receipt_long</span>
                  View Expenditure Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 dark:bg-primary/10 p-12 rounded-[4rem] border border-primary/20 flex flex-col md:flex-row items-center gap-10">
          <div className="size-24 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 shadow-2xl">
            <span className="material-symbols-outlined text-[48px]">fact_check</span>
          </div>
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white">Social Audit Program</h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed font-medium">We invite citizens to participate in our bi-annual Social Audit. Visit the Panchayat Bhawan to review physical bills and material quality reports.</p>
          </div>
          <button 
            onClick={() => setIsAuditModalOpen(true)}
            className="px-10 py-5 bg-primary text-white font-black rounded-[2rem] shadow-xl shadow-primary/30 hover:bg-green-600 transition-all whitespace-nowrap"
          >
            Schedule a Review
          </button>
        </div>
      </div>

      {/* Expenditure Modal */}
      {selectedExpenditure && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">{selectedExpenditure.name} - Expenditure</h3>
              <button onClick={() => setSelectedExpenditure(null)} className="text-gray-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined text-[28px]">close</span>
              </button>
            </div>
            <div className="p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={getExpenditureData(selectedExpenditure)}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {getExpenditureData(selectedExpenditure).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ReTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                {getExpenditureData(selectedExpenditure).map((item) => (
                  <div key={item.name} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="size-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{item.name}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 dark:text-white">₹{item.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Audit Scheduler Modal */}
      {isAuditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-primary text-white">
              <h3 className="text-xl font-black">Schedule Audit Visit</h3>
              <button onClick={() => setIsAuditModalOpen(false)} className="hover:bg-black/10 p-1 rounded-full transition-colors">
                <span className="material-symbols-outlined text-[28px]">close</span>
              </button>
            </div>
            <form onSubmit={handleAuditSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Preferred Date</label>
                  <input type="date" required className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Preferred Time</label>
                  <select required className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary">
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>02:00 PM</option>
                    <option>04:00 PM</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Audit Topic</label>
                <input type="text" placeholder="e.g. Material Quality for Road Project" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <button disabled={isSubmittingAudit} className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-green-600 transition-all flex items-center justify-center gap-2">
                {isSubmittingAudit ? 'Scheduling...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DevelopmentWorksPage;
