
import React, { useState } from 'react';
import { Language } from '../i18n';

interface SettingsPageProps {
  language: Language;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ language }) => {
  const [isSaving, setIsSaving] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  
  // State for PIN change form
  const [pinForm, setPinForm] = useState({
    currentPin: '',
    newPin: '',
    confirmPin: ''
  });
  const [pinError, setPinError] = useState('');

  const [settings, setSettings] = useState({
    officeOpen: '09:00 AM',
    officeClose: '05:30 PM',
    emergencyContact: '+91 12345 67890',
    panchayatEmail: 'office@rampur-panchayat.gov.in',
    aiPersonality: 'Formal & Helpful',
    allowPublicRegistrations: true
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('System settings updated successfully!');
    }, 1000);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');

    // Get stored PIN or default
    const storedPin = localStorage.getItem('admin_portal_pin') || '123456';

    if (pinForm.currentPin !== storedPin) {
      setPinError('Current PIN is incorrect.');
      return;
    }

    if (pinForm.newPin.length < 4) {
      setPinError('New PIN must be at least 4 digits.');
      return;
    }

    if (pinForm.newPin !== pinForm.confirmPin) {
      setPinError('New PIN and Confirm PIN do not match.');
      return;
    }

    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem('admin_portal_pin', pinForm.newPin);
      setIsSaving(false);
      setShowPasswordModal(false);
      setPinForm({ currentPin: '', newPin: '', confirmPin: '' });
      alert('Admin password changed successfully. Use the new PIN for your next login.');
    }, 1500);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Portal Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Configure global portal parameters and Panchayat defaults.</p>
        </div>
        <button 
          onClick={() => {
            setPinError('');
            setPinForm({ currentPin: '', newPin: '', confirmPin: '' });
            setShowPasswordModal(true);
          }}
          className="px-5 py-2.5 bg-red-50 text-red-600 font-black rounded-xl text-xs uppercase tracking-widest hover:bg-red-100 transition-all shadow-sm"
        >
          Change Admin PIN
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        <div className="p-8 space-y-8">
          <section className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Office Hours & Operation</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Opening Time</label>
                <input type="time" defaultValue="09:00" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Closing Time</label>
                <input type="time" defaultValue="17:30" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-8 border-t border-gray-50 dark:border-gray-700">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Official Contact Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Village Helpline</label>
                <input type="tel" value={settings.emergencyContact} onChange={e => setSettings({...settings, emergencyContact: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">Panchayat Email</label>
                <input type="email" value={settings.panchayatEmail} onChange={e => setSettings({...settings, panchayatEmail: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
          </section>

          <section className="space-y-4 pt-8 border-t border-gray-50 dark:border-gray-700">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Security & Access</h3>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl">
              <div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Allow Citizen Self-Registration</h4>
                <p className="text-xs text-gray-500">If enabled, residents can create accounts without pre-approval.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={settings.allowPublicRegistrations} onChange={() => setSettings({...settings, allowPublicRegistrations: !settings.allowPublicRegistrations})} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </section>
        </div>

        <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="px-10 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center gap-2"
          >
            {isSaving ? 'Updating...' : 'Apply System Changes'}
            {!isSaving && <span className="material-symbols-outlined">verified</span>}
          </button>
        </div>
      </div>

      {showPasswordModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-red-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-black">Change Admin PIN</h3>
              <button onClick={() => setShowPasswordModal(false)} className="hover:bg-white/10 p-1 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handlePasswordChange} className="p-8 space-y-4">
              {pinError && (
                <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl flex items-center gap-2 border border-red-100">
                  <span className="material-symbols-outlined text-sm">error</span>
                  {pinError}
                </div>
              )}
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current PIN</label>
                <input 
                  type="password" 
                  required 
                  value={pinForm.currentPin}
                  onChange={e => setPinForm({...pinForm, currentPin: e.target.value})}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500" 
                  placeholder="••••••"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">New PIN</label>
                <input 
                  type="password" 
                  required 
                  value={pinForm.newPin}
                  onChange={e => setPinForm({...pinForm, newPin: e.target.value})}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500" 
                  placeholder="New 4-6 digit PIN"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Confirm New PIN</label>
                <input 
                  type="password" 
                  required 
                  value={pinForm.confirmPin}
                  onChange={e => setPinForm({...pinForm, confirmPin: e.target.value})}
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500" 
                  placeholder="Repeat new PIN"
                />
              </div>
              <button 
                type="submit" 
                disabled={isSaving}
                className="w-full py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl mt-4 hover:bg-red-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSaving ? 'Updating...' : 'Confirm PIN Update'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
