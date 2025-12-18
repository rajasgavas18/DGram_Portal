
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserRole } from '../types';

interface LoginPageProps {
  onLogin: (role: UserRole, id: string) => void;
}

type PortalType = 'citizen' | 'official';

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [portal, setPortal] = useState<PortalType>('citizen');
  const [officialRole, setOfficialRole] = useState<UserRole.ADMIN | UserRole.SARPANCH>(UserRole.ADMIN);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [recoveryStep, setRecoveryStep] = useState(1);
  const [recoveryId, setRecoveryId] = useState('');
  const [isRecovering, setIsRecovering] = useState(false);
  
  // Login State
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (portal === 'official') {
      // Official Authentication Logic
      const currentAdminPin = localStorage.getItem('admin_portal_pin') || '123456';
      
      if (password === currentAdminPin) {
        onLogin(officialRole, loginId);
        navigate('/admin');
      } else {
        setError('Invalid Official ID or PIN.');
      }
    } else {
      // Citizen Authentication Logic
      const existingData = localStorage.getItem('registered_citizens');
      const citizens = existingData ? JSON.parse(existingData) : {};

      // Flexible Lookup: Try Aadhaar direct lookup or iterate to find Mobile match
      let user = citizens[loginId]; // Check Aadhaar (Key)
      
      if (!user) {
        // Search by Mobile if not found by Aadhaar
        user = Object.values(citizens).find((c: any) => c.mobile === loginId);
      }

      if (!user) {
        setError('Aadhaar or Mobile not registered. Please sign up first.');
        return;
      }

      // Check if PIN matches
      if (user.pin === password) {
        // Use the actual Aadhaar (PK) for the session even if they logged in with mobile
        onLogin(UserRole.RESIDENT, user.aadhaar); 
        navigate('/');
      } else {
        setError('Invalid Security PIN. Please try again.');
      }
    }
  };

  const handleStartRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRecovering(true);
    setTimeout(() => {
      setIsRecovering(false);
      setRecoveryStep(2);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRecovering(true);
    setTimeout(() => {
      setIsRecovering(false);
      setRecoveryStep(3);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background-light dark:bg-background-dark">
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-end p-12 bg-gray-900 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Governance" className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="relative z-10 text-white max-w-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-12 flex items-center justify-center rounded-xl bg-primary text-white">
              <span className="material-symbols-outlined text-[32px]">agriculture</span>
            </div>
            <h1 className="text-3xl font-black tracking-tighter">DGram Portal</h1>
          </div>
          <div className="w-16 h-1 bg-secondary rounded-full mb-6"></div>
          <h2 className="text-4xl font-black leading-tight tracking-tight mb-4">Unified Digital Gateway for <span className="text-primary">Village Excellence</span></h2>
          <p className="text-gray-400 font-medium">Please sign in to access village services, development trackers, and administrative tools.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 lg:p-20 bg-white dark:bg-gray-800">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left space-y-2">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Portal Login</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Secure access for the Rampur community.</p>
          </div>

          <div className="flex p-1.5 bg-gray-100 dark:bg-gray-700 rounded-2xl">
            <button onClick={() => setPortal('citizen')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${portal === 'citizen' ? 'bg-white dark:bg-gray-900 text-primary shadow-md' : 'text-gray-500 dark:text-gray-400'}`}>Citizen</button>
            <button onClick={() => setPortal('official')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${portal === 'official' ? 'bg-white dark:bg-gray-900 text-primary shadow-md' : 'text-gray-500 dark:text-gray-400'}`}>Official</button>
          </div>

          {portal === 'official' && (
            <div className="flex gap-4 mb-4">
              <button 
                type="button"
                onClick={() => setOfficialRole(UserRole.ADMIN)}
                className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${officialRole === UserRole.ADMIN ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-400'}`}
              >
                Admin
              </button>
              <button 
                type="button"
                onClick={() => setOfficialRole(UserRole.SARPANCH)}
                className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all ${officialRole === UserRole.SARPANCH ? 'bg-secondary text-white border-secondary' : 'border-gray-200 text-gray-400'}`}
              >
                Sarpanch
              </button>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl flex items-center gap-2 border border-red-100 animate-shake">
                <span className="material-symbols-outlined text-sm">error</span>
                {error}
              </div>
            )}
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">
                  {portal === 'citizen' ? 'Aadhaar or Mobile Number' : 'Official ID'}
                </label>
                <input 
                  type="text" 
                  required 
                  value={loginId}
                  onChange={e => setLoginId(e.target.value)}
                  placeholder={portal === 'citizen' ? '12-digit Aadhaar / 10-digit Mobile' : 'Enter Employee ID'} 
                  className="block w-full px-4 py-4 rounded-2xl border-none bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary" 
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Security PIN</label>
                <input 
                  type="password" 
                  required 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••" 
                  className="block w-full px-4 py-4 rounded-2xl border-none bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary" 
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                <span className="text-sm text-gray-500">Stay Logged In</span>
              </label>
              <button type="button" onClick={() => { setShowForgotModal(true); setRecoveryStep(1); }} className="text-sm font-bold text-secondary hover:underline underline-offset-4">Forgot PIN?</button>
            </div>

            <button type="submit" className="w-full py-4 bg-primary hover:bg-green-600 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2">
              Secure Access <span className="material-symbols-outlined text-[20px]">login</span>
            </button>
          </form>

          <div className="text-center pt-8 border-t border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-500">New to Rampur Digital? <Link to="/signup" className="font-bold text-primary hover:underline">Register Account</Link></p>
          </div>
        </div>
      </div>

      {/* Forgot PIN Recovery Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] p-8 text-center shadow-2xl animate-scale-in">
            <div className="size-16 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-[32px]">lock_reset</span>
            </div>
            
            {recoveryStep === 1 && (
              <form onSubmit={handleStartRecovery} className="space-y-6">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Recover PIN</h3>
                <p className="text-sm text-gray-500">Enter your registered Mobile number.</p>
                <input 
                  type="text" 
                  required 
                  value={recoveryId}
                  onChange={(e) => setRecoveryId(e.target.value)}
                  placeholder="Mobile Number" 
                  className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" 
                />
                <button disabled={isRecovering} className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg">
                  {isRecovering ? 'Processing...' : 'Send OTP'}
                </button>
              </form>
            )}

            {recoveryStep === 2 && (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Verify OTP</h3>
                <p className="text-sm text-gray-500">Enter code sent to +91 {recoveryId}</p>
                <div className="flex justify-center gap-2">
                  <input type="text" maxLength={4} className="w-32 text-center text-lg font-bold rounded-xl bg-gray-100 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="0000" />
                </div>
                <button disabled={isRecovering} className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg">
                  {isRecovering ? 'Verifying...' : 'Verify & Continue'}
                </button>
              </form>
            )}

            {recoveryStep === 3 && (
              <div className="space-y-6 animate-scale-in">
                <div className="size-16 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-[32px]">check_circle</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">Success!</h3>
                <p className="text-sm text-gray-500">A reset link has been sent to your device.</p>
                <button onClick={() => setShowForgotModal(false)} className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl">Return to Login</button>
              </div>
            )}

            {recoveryStep !== 3 && (
              <button onClick={() => setShowForgotModal(false)} className="mt-4 text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600">Cancel</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
