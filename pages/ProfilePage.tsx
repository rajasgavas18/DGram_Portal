
import React, { useState, useEffect } from 'react';

interface ProfilePageProps {
  userId: string;
  onUpdateId: (newId: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ userId, onUpdateId }) => {
  const [user, setUser] = useState<any>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showSmsToast, setShowSmsToast] = useState(false);
  const [receivedCode, setReceivedCode] = useState('');
  const [otp, setOtp] = useState('');
  const [newMobile, setNewMobile] = useState('');
  
  // PIN change state
  const [pinForm, setPinForm] = useState({ current: '', new: '', confirm: '' });
  const [pinError, setPinError] = useState('');

  useEffect(() => {
    const data = localStorage.getItem('registered_citizens');
    if (data) {
      const citizens = JSON.parse(data);
      if (citizens[userId]) {
        setUser({ ...citizens[userId], id: userId });
      }
    }
  }, [userId]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    // If mobile changed, require SMS OTP
    if (newMobile && newMobile !== user.mobile) {
      setTimeout(() => {
        const code = Math.floor(1000 + Math.random() * 9000).toString();
        setReceivedCode(code);
        setIsUpdating(false);
        setShowOtpModal(true);
        // Show SMS Toast simulation
        setTimeout(() => {
          setShowSmsToast(true);
        }, 1000);
      }, 1200);
      return;
    }

    persistChanges(user);
  };

  const persistChanges = (updatedUser: any) => {
    const data = localStorage.getItem('registered_citizens');
    const citizens = data ? JSON.parse(data) : {};
    
    // Ensure identifier consistency
    if (updatedUser.id !== userId) {
      delete citizens[userId];
    }
    
    citizens[updatedUser.aadhaar] = {
      fullName: updatedUser.fullName,
      pin: updatedUser.pin,
      mobile: updatedUser.mobile,
      aadhaar: updatedUser.aadhaar,
      registeredAt: user.registeredAt
    };

    localStorage.setItem('registered_citizens', JSON.stringify(citizens));
    onUpdateId(updatedUser.aadhaar);
    setIsUpdating(false);
    alert('Profile successfully updated!');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === receivedCode) {
      const updatedUser = { ...user, mobile: newMobile };
      persistChanges(updatedUser);
      setShowOtpModal(false);
      setShowSmsToast(false);
      setOtp('');
      setNewMobile('');
    } else {
      alert('Invalid OTP. Please check the SMS notification.');
    }
  };

  const handlePinChange = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');

    if (pinForm.current !== user.pin) {
      setPinError('Incorrect current PIN.');
      return;
    }
    if (pinForm.new.length < 6) {
      setPinError('PIN must be 6 digits.');
      return;
    }
    if (pinForm.new !== pinForm.confirm) {
      setPinError('New PINs do not match.');
      return;
    }

    const updatedUser = { ...user, pin: pinForm.new };
    persistChanges(updatedUser);
    setPinForm({ current: '', new: '', confirm: '' });
  };

  if (!user) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin size-12 border-4 border-primary border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 animate-fade-in relative">
      
      {/* SMS Notification Simulation */}
      {showSmsToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] w-full max-w-sm px-4 animate-slide-down">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl p-4 shadow-2xl flex items-center gap-4">
            <div className="size-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0">
              <span className="material-symbols-outlined">sms</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-0.5">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">Messages • Just Now</p>
                <button onClick={() => setShowSmsToast(false)} className="text-gray-400"><span className="material-symbols-outlined text-sm">close</span></button>
              </div>
              <p className="text-xs font-bold text-gray-900 dark:text-white leading-tight">
                DGram: Verification code for mobile update is <span className="text-primary underline decoration-2 underline-offset-2">{receivedCode}</span>.
              </p>
            </div>
          </div>
        </div>
      )}

      <div>
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Citizen Profile</h1>
        <p className="text-gray-500 font-medium">Verified settings for your Rampur account.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">person</span>
              Identity Details
            </h3>
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    value={user.fullName}
                    onChange={e => setUser({...user, fullName: e.target.value})}
                    className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">Aadhaar (ID)</label>
                  <input 
                    type="text" 
                    disabled
                    value={user.aadhaar}
                    className="w-full p-4 rounded-2xl bg-gray-100 dark:bg-gray-800 border-none outline-none text-gray-400 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 ml-1">Mobile Number</label>
                <div className="flex gap-4">
                  <input 
                    type="tel" 
                    placeholder={user.mobile}
                    value={newMobile}
                    onChange={e => setNewMobile(e.target.value)}
                    className="flex-1 p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-secondary"
                  />
                  {newMobile && newMobile !== user.mobile && (
                    <div className="flex items-center text-secondary text-[10px] font-black uppercase bg-secondary/10 px-4 rounded-2xl">
                      SMS Verification Required
                    </div>
                  )}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isUpdating}
                className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all"
              >
                {isUpdating ? 'Sending Code...' : 'Save Updated Details'}
              </button>
            </form>
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-sm">
            <h3 className="text-sm font-black uppercase tracking-widest text-red-500 mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">security</span>
              Security & Privacy
            </h3>
            <form onSubmit={handlePinChange} className="space-y-4">
              {pinError && <p className="text-xs font-bold text-red-500 bg-red-50 p-3 rounded-xl border border-red-100">{pinError}</p>}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">Current PIN</label>
                  <input 
                    type="password" 
                    required
                    value={pinForm.current}
                    onChange={e => setPinForm({...pinForm, current: e.target.value})}
                    placeholder="••••••"
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">New 6-Digit PIN</label>
                  <input 
                    type="password" 
                    required
                    maxLength={6}
                    value={pinForm.new}
                    onChange={e => setPinForm({...pinForm, new: e.target.value})}
                    placeholder="New PIN"
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">Confirm PIN</label>
                  <input 
                    type="password" 
                    required
                    value={pinForm.confirm}
                    onChange={e => setPinForm({...pinForm, confirm: e.target.value})}
                    placeholder="Confirm PIN"
                    className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-red-600 text-white font-black rounded-2xl shadow-xl hover:bg-red-700 transition-all">
                Update Security PIN
              </button>
            </form>
          </section>
        </div>

        {/* Sidebar Status */}
        <div className="space-y-6">
          <div className="bg-primary/5 dark:bg-primary/10 rounded-[2.5rem] p-8 border border-primary/20 text-center">
            <div className="size-20 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4 border-4 border-white dark:border-gray-800">
               <span className="material-symbols-outlined text-[40px]">verified_user</span>
            </div>
            <h4 className="text-xl font-black text-gray-900 dark:text-white">Profile Verified</h4>
            <p className="text-xs text-gray-500 mt-2 font-medium">Securely connected to Digital Panchayat database.</p>
          </div>
          
          <div className="bg-secondary/5 rounded-[2.5rem] p-8 border border-secondary/20">
            <h5 className="text-[10px] font-black uppercase tracking-widest text-secondary mb-4">Mobile Status</h5>
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-700 dark:text-gray-300">{user.mobile}</p>
              <span className="px-2 py-0.5 bg-green-100 text-green-600 text-[10px] font-black rounded">AUTH_SUCCESS</span>
            </div>
          </div>
        </div>
      </div>

      {/* OTP Verification Modal */}
      {showOtpModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-secondary text-white text-center">
              <div className="size-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                <span className="material-symbols-outlined text-[32px]">sms</span>
              </div>
              <h3 className="text-xl font-black">Verify New Mobile</h3>
              <p className="text-xs opacity-80 mt-1">Check your phone for the SMS code.</p>
            </div>
            <form onSubmit={handleVerifyOtp} className="p-8 space-y-6">
              <div className="space-y-1.5 text-center">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400">4-Digit Code</label>
                <div className="flex justify-center">
                  <input 
                    type="text" 
                    required 
                    maxLength={4}
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    className="w-32 text-center p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-secondary text-2xl font-black tracking-widest"
                    placeholder="0000"
                  />
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-secondary text-white font-black rounded-2xl shadow-xl hover:bg-orange-600 transition-all">
                Confirm Mobile Update
              </button>
              <button 
                type="button" 
                onClick={() => { setShowOtpModal(false); setShowSmsToast(false); setNewMobile(''); }}
                className="w-full text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-gray-600"
              >
                Cancel Change
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
