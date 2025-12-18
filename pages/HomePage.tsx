
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchRuralNews } from '../geminiService';
import { translations, Language } from '../i18n';

interface HomePageProps {
  addComplaint: (cmp: { villagerName: string; category: string; description: string }) => void;
  language: Language;
}

const HomePage: React.FC<HomePageProps> = ({ addComplaint, language }) => {
  const [news, setNews] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ villagerName: '', category: 'General', description: '' });
  const t = translations[language].home;

  useEffect(() => {
    setNews([]); // Clear old news on language change
    fetchRuralNews(language).then(setNews);
  }, [language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addComplaint(formData);
    setIsModalOpen(false);
    setFormData({ villagerName: '', category: 'General', description: '' });
    alert(language === 'Hindi' ? "शिकायत सफलतापूर्वक दर्ज की गई!" : "Complaint registered successfully!");
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center justify-center text-center p-8 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Rural Landscape" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl flex flex-col items-center gap-6">
          <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md border border-white/30">
            Est. 1890
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-lg">
            {t.heroTitle}
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl font-medium">
            {t.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="h-12 px-8 rounded-lg bg-primary hover:bg-green-600 text-white font-bold transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">report_problem</span>
              {t.lodgeComplaint}
            </button>
            <Link 
              to="/services"
              className="h-12 px-8 rounded-lg bg-white hover:bg-gray-100 text-gray-900 font-bold transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined">description</span>
              {t.applyCertificate}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-background-dark border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: t.stats.population, value: '4,250', icon: 'groups', color: 'blue' },
              { label: t.stats.literacy, value: '78%', icon: 'school', color: 'green' },
              { label: t.stats.projects, value: '12', icon: 'check_circle', color: 'orange' },
              { label: t.stats.funds, value: '₹12.5L', icon: 'currency_rupee', color: 'purple' },
            ].map((stat) => (
              <div key={stat.label} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center shadow-sm transition-transform hover:-translate-y-1">
                <div className={`p-3 rounded-full bg-${stat.color}-50 dark:bg-${stat.color}-900/20 text-${stat.color}-600 mb-3`}>
                  <span className="material-symbols-outlined text-[32px]">{stat.icon}</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic News Feed */}
      <section className="py-16 bg-white dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-10">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">newspaper</span>
              {t.newsHeader}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.length > 0 ? news.map((item, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all">
                <span className="inline-block px-2 py-1 rounded text-[10px] font-bold bg-primary/10 text-primary uppercase mb-4">{item.tag}</span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">{item.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-gray-400">{item.date}</span>
                  <a href={item.url} target="_blank" className="text-primary font-bold text-sm">Read More</a>
                </div>
              </div>
            )) : (
              <div className="col-span-3 text-center py-12 text-gray-400">
                <div className="animate-pulse flex flex-col items-center">
                  <span className="material-symbols-outlined text-4xl mb-2">sync</span>
                  <p>{t.fetchingNews}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Complaint Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{t.lodgeComplaint}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.villagerName}
                  onChange={e => setFormData({...formData, villagerName: e.target.value})}
                  className="w-full rounded-xl border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-primary outline-none px-4 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  className="w-full rounded-xl border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-primary outline-none px-4 py-2"
                >
                  <option>Water Supply</option>
                  <option>Electricity</option>
                  <option>Roads</option>
                  <option>Waste Management</option>
                  <option>Education</option>
                  <option>General</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Description</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full rounded-xl border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 focus:ring-primary outline-none px-4 py-2"
                  placeholder="Tell us what's wrong..."
                />
              </div>
              <button type="submit" className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-green-600 transition-all">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
