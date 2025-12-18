
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const governmentLinks = [
    { name: 'National Portal', url: 'https://www.india.gov.in' },
    { name: 'State Govt Portal', url: 'https://www.maharashtra.gov.in' },
    { name: 'District Portal', url: 'https://pune.gov.in' },
    { name: 'Digital India', url: 'https://www.digitalindia.gov.in' },
    { name: 'Panchayat Raj Dept', url: 'https://panchayat.gov.in' },
  ];

  return (
    <footer className="bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pt-16 pb-12 px-4 md:px-10 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="size-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="material-symbols-outlined">agriculture</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">DGram Portal</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Empowering rural communities through digital governance, transparency, and accessible government services for all citizens.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-6">Government Links</h4>
            <ul className="space-y-3">
              {governmentLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-6">Emergency Numbers</h4>
            <ul className="space-y-4">
              {[
                { label: 'Police', val: '100', icon: 'local_police' },
                { label: 'Ambulance', val: '108', icon: 'medical_services' },
                { label: 'Fire', val: '101', icon: 'fire_truck' },
                { label: 'Women Helpline', val: '1091', icon: 'female' },
              ].map((em) => (
                <li key={em.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined text-[18px]">{em.icon}</span>
                    {em.label}
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{em.val}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 dark:text-white font-bold mb-6">Office Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary mt-0.5">location_on</span>
                <span className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Gram Panchayat Bhavan, Main Market Road, Rampur Village, District XYZ, State - 400001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">call</span>
                <a href="tel:+911234567890" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary">+91 12345 67890</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gray-100 dark:bg-gray-800"></div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 DGram Panchayat Portal. All rights reserved.</p>
          <div className="flex gap-8">
            {['Privacy Policy', 'Terms of Use', 'Accessibility', 'RTI'].map((l) => (
              <Link 
                key={l} 
                to="/" 
                className="text-xs text-gray-500 dark:text-gray-400 hover:text-primary transition-colors"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
