
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UserRole } from '../types';
import { translations, Language } from '../i18n';

interface NavbarProps {
  userRole: UserRole | null;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  language: Language;
  setLanguage: (l: string) => void;
  toggleAdminSidebar?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ userRole, onLogout, isDarkMode, toggleDarkMode, language, setLanguage, toggleAdminSidebar }) => {
  const location = useLocation();
  const [langMenu, setLangMenu] = useState(false);
  const isAdminView = userRole === UserRole.ADMIN || userRole === UserRole.SARPANCH;
  const t = translations[language].nav;

  const languages = ['English', 'Hindi', 'Marathi', 'Gujarati'];

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-surface-light dark:bg-surface-dark px-4 py-3 md:px-10 shadow-sm transition-colors border-t-4 border-t-secondary">
      <div className="flex items-center gap-4">
        {isAdminView && (
          <button 
            onClick={toggleAdminSidebar}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        )}
        <Link to="/" className="flex items-center gap-3">
          <div className="size-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
            <span className="material-symbols-outlined text-[28px]">agriculture</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-lg font-bold leading-tight tracking-tight text-gray-900 dark:text-white">DGram Portal</h2>
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-400">Digital Panchayat</span>
          </div>
        </Link>
      </div>

      <div className="flex-1 flex justify-end gap-3 md:gap-8 items-center">
        <nav className="hidden md:flex items-center gap-9">
          {!isAdminView ? (
            <>
              <Link to="/" className={`text-sm font-medium ${location.pathname === '/' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>{t.home}</Link>
              <Link to="/about" className={`text-sm font-medium ${location.pathname === '/about' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>{t.about}</Link>
              <Link to="/development" className={`text-sm font-medium ${location.pathname === '/development' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>{t.development}</Link>
              <Link to="/tourism" className={`text-sm font-medium ${location.pathname === '/tourism' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>{t.tourism}</Link>
              <Link to="/services" className={`text-sm font-medium ${location.pathname === '/services' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>{t.services}</Link>
              <Link to="/profile" className={`flex items-center gap-1.5 text-sm font-bold ${location.pathname === '/profile' ? 'text-primary' : 'text-gray-700 dark:text-gray-200'} hover:text-primary transition-colors`}>
                <span className="material-symbols-outlined text-[20px]">account_circle</span>
                Profile
              </Link>
            </>
          ) : (
            <Link to="/admin" className="text-sm font-bold text-primary">{t.dashboard}</Link>
          )}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
            <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setLangMenu(!langMenu)}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 px-2 md:px-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <span className="material-symbols-outlined text-[20px]">language</span>
              <span className="hidden sm:inline">{language}</span>
            </button>
            {langMenu && (
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2">
                {languages.map(l => (
                  <button 
                    key={l}
                    onClick={() => { setLanguage(l); setLangMenu(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 ${language === l ? 'text-primary font-bold' : 'text-gray-700 dark:text-gray-300'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={onLogout}
            className="flex items-center justify-center rounded-lg h-9 md:h-10 px-3 md:px-4 bg-gray-100 dark:bg-gray-800 hover:bg-red-500 hover:text-white text-gray-900 dark:text-white text-xs md:text-sm font-bold transition-all gap-2"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            {t.logout}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
