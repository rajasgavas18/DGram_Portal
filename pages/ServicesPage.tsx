
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { translations, Language } from '../i18n';
import { ServiceApplication, UserRole } from '../types';

interface ServicesPageProps {
  language: Language;
  userRole: UserRole | null;
  addApplication: (app: Omit<ServiceApplication, 'id' | 'date' | 'status'>) => void;
}

type ServiceCategory = 'All' | 'Certificates' | 'Bills' | 'Land' | 'Agriculture';

const ServicesPage: React.FC<ServicesPageProps> = ({ language, userRole, addApplication }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<ServiceCategory>('All');
  const [activeService, setActiveService] = useState<any>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', idNumber: '', file: null as File | null });
  const [billFetched, setBillFetched] = useState(false);
  const [amount, setAmount] = useState(0);

  const t = translations[language].services;

  const services = [
    { id: 'birth', title: 'Birth Certificate', icon: 'child_care', category: 'Certificates', desc: 'Apply for a new birth certificate or track application.' },
    { id: 'prop_tax', title: 'Property Tax', icon: 'home_work', category: 'Bills', desc: 'Pay your yearly property and house taxes online.' },
    { id: 'water', title: 'Water Bill', icon: 'water_drop', category: 'Bills', desc: 'Check consumption and pay your monthly water bills.' },
    { id: 'land', title: 'Land Record (7/12)', icon: 'map', category: 'Land', desc: 'View and download official land ownership records.' },
    { id: 'caste', title: 'Caste Certificate', icon: 'badge', category: 'Certificates', desc: 'Official documentation for social category verification.' },
    { id: 'income', title: 'Income Certificate', icon: 'payments', category: 'Certificates', desc: 'Proof of household income for government schemes.' },
    { id: 'soil', title: 'Soil Health Card', icon: 'psychology_alt', category: 'Agriculture', desc: 'Report on nutrients and health status of your farmland.' },
    { id: 'irrigate', title: 'Irrigation Request', icon: 'opacity', category: 'Agriculture', desc: 'Request water channel allocation for your crops.' },
  ];

  const filteredServices = filter === 'All' ? services : services.filter(s => s.category === filter);

  const handleApplyClick = (service: any) => {
    if (!userRole) {
      setShowLoginPrompt(true);
      return;
    }
    setActiveService(service);
    setStep(1);
    setBillFetched(false);
    setFormData({ name: '', idNumber: '', file: null });
  };

  const handleFetchBill = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setAmount(Math.floor(Math.random() * 500) + 150);
      setBillFetched(true);
      setIsSubmitting(false);
    }, 1200);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      addApplication({
        serviceName: activeService.title,
        applicantName: formData.name || 'Anonymous Resident',
        amount: amount > 0 ? amount : undefined
      });
      setIsSubmitting(false);
      setStep(3); // Success Step
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">{t.title}</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">{t.desc}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {t.categories.map((cat: string, index: number) => {
            const originalCat = ['All', 'Certificates', 'Bills', 'Land', 'Agriculture'][index] as ServiceCategory;
            return (
              <button
                key={cat}
                onClick={() => setFilter(originalCat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  filter === originalCat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 border border-gray-100 dark:border-gray-700 hover:border-primary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col hover:border-primary transition-all group">
            <div className="size-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-symbols-outlined text-[32px]">{service.icon}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 leading-relaxed flex-1">
              {service.desc}
            </p>
            <button 
              onClick={() => handleApplyClick(service)}
              className="w-full py-3.5 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-bold text-sm rounded-xl hover:bg-primary hover:text-white transition-all shadow-sm"
            >
              {service.category === 'Bills' ? 'Check & Pay' : t.apply}
            </button>
          </div>
        ))}
      </div>

      {/* Login Required Prompt */}
      {showLoginPrompt && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] p-8 text-center shadow-2xl animate-scale-in border border-gray-100 dark:border-gray-700">
            <div className="size-20 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[40px]">lock</span>
            </div>
            <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Login Required</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              Please sign in to your citizen account to access and apply for digital services.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => navigate('/login')}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:bg-green-600 transition-all flex items-center justify-center gap-2"
              >
                Sign In Now
                <span className="material-symbols-outlined text-[20px]">login</span>
              </button>
              <button 
                onClick={() => setShowLoginPrompt(false)}
                className="w-full py-3 text-gray-500 dark:text-gray-400 font-bold hover:text-gray-800 transition-all"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Application Modal */}
      {activeService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            {/* Header */}
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-2xl bg-primary text-white flex items-center justify-center">
                  <span className="material-symbols-outlined">{activeService.icon}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{activeService.title}</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{activeService.category} Portal</p>
                </div>
              </div>
              <button onClick={() => setActiveService(null)} className="text-gray-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined text-[28px]">close</span>
              </button>
            </div>

            <div className="p-8">
              {/* Step Progress */}
              <div className="flex items-center justify-center gap-4 mb-10">
                {[1, 2].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <div className={`size-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      step >= s ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
                    }`}>
                      {s}
                    </div>
                    {s === 1 && <div className={`w-12 h-0.5 rounded ${step > 1 ? 'bg-primary' : 'bg-gray-100 dark:bg-gray-700'}`}></div>}
                  </div>
                ))}
              </div>

              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Applicant Full Name</label>
                      <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full rounded-2xl border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 outline-none focus:ring-2 focus:ring-primary"
                        placeholder="As per Aadhaar"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-bold text-gray-700 dark:text-gray-300">
                        {activeService.category === 'Bills' ? 'Consumer ID / Account No.' : 'Aadhaar / ID Number'}
                      </label>
                      <input 
                        type="text"
                        value={formData.idNumber}
                        onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                        className="w-full rounded-2xl border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Enter unique identification"
                      />
                    </div>
                  </div>

                  {activeService.category === 'Bills' ? (
                    <button 
                      onClick={handleFetchBill}
                      disabled={!formData.idNumber || isSubmitting}
                      className="w-full py-4 bg-secondary text-white font-bold rounded-2xl shadow-xl hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? 'Fetching...' : 'Fetch Bill Details'}
                      {!isSubmitting && <span className="material-symbols-outlined">receipt_long</span>}
                    </button>
                  ) : (
                    <button 
                      onClick={() => setStep(2)}
                      disabled={!formData.name || !formData.idNumber}
                      className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-xl hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                    >
                      Next: Documents
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                  )}

                  {billFetched && (
                    <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-3xl animate-slide-up">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-sm font-medium text-blue-800 dark:text-blue-300">Pending Amount</span>
                        <span className="text-2xl font-black text-blue-900 dark:text-blue-100">₹{amount}</span>
                      </div>
                      <button 
                        onClick={() => setStep(2)}
                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all"
                      >
                        Proceed to Payment
                      </button>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="p-10 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-[2rem] flex flex-col items-center text-center">
                    <div className={`size-16 rounded-full flex items-center justify-center mb-4 ${formData.file ? 'bg-green-100 text-green-600' : 'bg-gray-50 dark:bg-gray-900 text-gray-400'}`}>
                      <span className="material-symbols-outlined text-[32px]">{formData.file ? 'check_circle' : 'upload_file'}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {activeService.category === 'Bills' ? 'Secure Payment Verification' : 'Upload Supporting Document'}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1 mb-6">PDF or JPEG (Max 5MB)</p>
                    
                    <input 
                      type="file" 
                      id="file-upload" 
                      className="hidden" 
                      onChange={(e) => setFormData({...formData, file: e.target.files?.[0] || null})}
                    />
                    <label htmlFor="file-upload" className="px-6 py-2 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 cursor-pointer hover:bg-gray-50 transition-colors">
                      {formData.file ? 'Change File' : 'Select File'}
                    </label>
                  </div>

                  <div className="flex gap-4">
                    <button onClick={() => setStep(1)} className="flex-1 py-4 border border-gray-100 dark:border-gray-700 text-gray-500 dark:text-gray-400 font-bold rounded-2xl hover:bg-gray-50 transition-all">
                      Go Back
                    </button>
                    <button 
                      onClick={handleFinalSubmit}
                      disabled={isSubmitting}
                      className="flex-[2] py-4 bg-primary text-white font-bold rounded-2xl shadow-xl hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="size-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                          Processing...
                        </>
                      ) : (
                        activeService.category === 'Bills' ? `Pay ₹${amount} & Submit` : 'Submit Application'
                      )}
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center py-8 animate-scale-in">
                  <div className="size-20 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/30">
                    <span className="material-symbols-outlined text-[40px]">check_circle</span>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Request Received!</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[280px] mx-auto">
                    Your application for <strong>{activeService.title}</strong> has been sent to Gram Panchayat office.
                  </p>
                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl mb-8 flex justify-between items-center text-left">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reference ID</p>
                      <p className="text-sm font-black text-gray-900 dark:text-white">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary">verified</span>
                  </div>
                  <button 
                    onClick={() => setActiveService(null)}
                    className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:opacity-90 transition-all"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
