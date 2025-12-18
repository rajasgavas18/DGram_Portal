
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Details, 2: OTP
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [showSmsToast, setShowSmsToast] = useState(false);
  const [receivedCode, setReceivedCode] = useState('');
  
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    aadhaar: '',
    pin: ''
  });

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validations
    if (formData.mobile.length !== 10) {
      setError('Enter a valid 10-digit mobile number.');
      setLoading(false);
      return;
    }
    if (formData.aadhaar.length !== 12) {
      setError('Aadhaar must be exactly 12 digits.');
      setLoading(false);
      return;
    }

    // Check database
    const existingData = localStorage.getItem('registered_citizens');
    const citizens = existingData ? JSON.parse(existingData) : {};
    const isDuplicate = Object.values(citizens).some((c: any) => 
      c.mobile === formData.mobile || c.aadhaar === formData.aadhaar
    );

    if (isDuplicate) {
      setError('This Mobile or Aadhaar is already registered.');
      setLoading(false);
      return;
    }

    // Simulate sending SMS
    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setReceivedCode(code);
      setLoading(false);
      setStep(2);
      
      // Trigger SMS Simulation Toast after a short delay
      setTimeout(() => {
        setShowSmsToast(true);
      }, 800);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (otp === receivedCode) {
        const existingData = localStorage.getItem('registered_citizens');
        const citizens = existingData ? JSON.parse(existingData) : {};

        citizens[formData.aadhaar] = {
          fullName: formData.fullName,
          mobile: formData.mobile,
          aadhaar: formData.aadhaar,
          pin: formData.pin,
          registeredAt: new Date().toISOString()
        };

        localStorage.setItem('registered_citizens', JSON.stringify(citizens));
        
        setLoading(false);
        setShowSmsToast(false);
        alert("Verification successful! Account created.");
        navigate('/login');
      } else {
        setError('Incorrect OTP. Please check the SMS notification.');
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background-light dark:bg-background-dark p-6 relative">
      
      {/* SMS Notification Simulation */}
      {showSmsToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm px-4 animate-slide-down">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl p-4 shadow-2xl flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-secondary flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined">sms</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-0.5">
                <p className="text-[10px] font-black uppercase tracking-widest text-secondary">Messages • Just Now</p>
                <button onClick={() => setShowSmsToast(false)} className="text-gray-400"><span className="material-symbols-outlined text-sm">close</span></button>
              </div>
              <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                DGram: Your OTP for registration is <span className="text-secondary underline decoration-2 underline-offset-2">{receivedCode}</span>. Do not share.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        
        {/* Decorative Side */}
        <div className="w-full md:w-2/5 bg-primary p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 size-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl"></div>
          <div className="relative z-10">
            <div className="size-14 rounded-2xl bg-white/20 flex items-center justify-center mb-8 backdrop-blur-md">
              <span className="material-symbols-outlined text-[36px]">verified_user</span>
            </div>
            <h2 className="text-3xl font-black leading-tight">Proper Identity</h2>
            <p className="text-white/80 mt-4 text-sm font-medium">Verified registration via SMS OTP for a safer community.</p>
          </div>
          <div className="relative z-10 space-y-4">
             <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-white/60">sms</span>
                <span className="text-xs font-bold uppercase tracking-wider">SMS Authentication</span>
             </div>
             <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-white/60">security</span>
                <span className="text-xs font-bold uppercase tracking-wider">Secure Database</span>
             </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 p-8 sm:p-12 flex flex-col justify-center">
          {step === 1 ? (
            <div className="animate-fade-in space-y-8">
              <div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-white">Sign Up</h1>
                <p className="text-sm text-gray-500 mt-1">Register as a citizen of Rampur.</p>
              </div>

              <form onSubmit={handleInitialSubmit} className="space-y-5">
                {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl flex items-center gap-2 border border-red-100 animate-shake">
                    <span className="material-symbols-outlined text-sm">error</span>
                    {error}
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.fullName}
                      onChange={e => setFormData({...formData, fullName: e.target.value})}
                      placeholder="Full Name"
                      className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Mobile</label>
                    <input 
                      type="tel" 
                      required 
                      maxLength={10}
                      value={formData.mobile}
                      onChange={e => setFormData({...formData, mobile: e.target.value})}
                      placeholder="10 Digits"
                      className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Aadhaar ID</label>
                  <input 
                    type="text" 
                    required 
                    maxLength={12}
                    value={formData.aadhaar}
                    onChange={e => setFormData({...formData, aadhaar: e.target.value})}
                    placeholder="12 Digits"
                    className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm tracking-widest"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Secure PIN</label>
                  <input 
                    type="password" 
                    required 
                    maxLength={6}
                    value={formData.pin}
                    onChange={e => setFormData({...formData, pin: e.target.value})}
                    placeholder="6-digit PIN"
                    className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-primary hover:bg-green-600 text-white font-black rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? 'Sending SMS...' : 'Verify Mobile via SMS'}
                  <span className="material-symbols-outlined text-[20px]">send</span>
                </button>

                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Login</Link>
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="animate-scale-in space-y-8 text-center">
              <div>
                <div className="size-16 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-[32px]">mark_email_read</span>
                </div>
                <h1 className="text-2xl font-black text-gray-900 dark:text-white">Verify SMS</h1>
                <p className="text-sm text-gray-500 mt-1">Checking code sent to <span className="font-bold text-gray-900 dark:text-white">+91 {formData.mobile}</span></p>
              </div>

              <form onSubmit={handleVerifyOtp} className="space-y-6">
                {error && (
                  <div className="p-3 bg-red-50 text-red-600 text-xs font-bold rounded-xl border border-red-100 animate-shake">
                    {error}
                  </div>
                )}
                
                <div className="flex justify-center">
                  <input 
                    type="text" 
                    required 
                    maxLength={4}
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    placeholder="0000"
                    className="w-40 text-center p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-secondary text-3xl font-black tracking-[1rem] pl-8"
                  />
                </div>

                <div className="space-y-4">
                  <button 
                    type="submit" 
                    disabled={loading || otp.length < 4}
                    className="w-full py-4 bg-secondary text-white font-black rounded-2xl shadow-xl shadow-secondary/20 hover:bg-orange-600 transition-all disabled:opacity-50"
                  >
                    {loading ? 'Authenticating...' : 'Confirm Registration'}
                  </button>
                  
                  <button type="button" onClick={() => setStep(1)} className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600">Back to details</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
