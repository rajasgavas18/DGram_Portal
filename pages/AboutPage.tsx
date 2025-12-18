
import React from 'react';
import { translations, Language } from '../i18n';
import { PanchayatMember } from '../types';

interface AboutPageProps {
  language: Language;
}

const AboutPage: React.FC<AboutPageProps> = ({ language }) => {
  const t = translations[language].about;

  const stats = [
    { label: 'Total Population', value: '4,250', icon: 'groups' },
    { label: 'Households', value: '840', icon: 'home' },
    { label: 'Village Area', value: '1,200 Acres', icon: 'map' },
    { label: 'Literacy Rate', value: '78%', icon: 'school' },
    { label: 'Primary Schools', value: '2', icon: 'menu_book' },
    { label: 'Health Center', value: '1 (Active)', icon: 'health_and_safety' },
  ];

  const members: PanchayatMember[] = [
    {
      id: 'm1',
      name: 'Smt. Shanti Devi Patel',
      roleKey: 'sarpanch',
      role: 'Sarpanch',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      contact: '+91 98765 43210'
    },
    {
      id: 'm2',
      name: 'Shri. Rajesh Kumar',
      roleKey: 'gramsevak',
      role: 'Gramsevak',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      contact: '+91 88888 77777'
    },
    {
      id: 'm3',
      name: 'Shri. Anil Deshmukh',
      roleKey: 'ward_member',
      role: 'Ward Member',
      wardNumber: 1,
      imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'm4',
      name: 'Smt. Rekha Bai',
      roleKey: 'ward_member',
      role: 'Ward Member',
      wardNumber: 2,
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'm5',
      name: 'Shri. Vijay Patil',
      roleKey: 'ward_member',
      role: 'Ward Member',
      wardNumber: 3,
      imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Header */}
      <section className="relative h-[400px] flex items-center justify-center text-center p-8 bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80" 
            alt="Village View" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">{t.title}</h1>
          <p className="text-lg md:text-xl text-gray-200">A heritage of culture, a future of digital excellence.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-16 space-y-24">
        
        {/* History Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">history_edu</span>
              {t.historyTitle}
            </h2>
            <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Rampur has been a beacon of resilience and culture for over 130 years. Founded near the banks of the sacred river, it began as a small agricultural settlement known for its fertile soil and communal harmony. 
              </p>
              <p>
                The village played a humble yet significant role during the national independence movement, with many elders recalling the visits of prominent leaders who encouraged rural self-sufficiency. Today, while we preserve our ancient temples and traditional festivals, we are rapidly transitioning into a "Digital Gram," integrating technology into our everyday governance.
              </p>
            </div>
          </div>
          <div className="rounded-[2.5rem] overflow-hidden shadow-2xl rotate-3">
            <img 
              src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80" 
              alt="Village Culture" 
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white">{t.statsTitle}</h2>
            <p className="text-gray-500 font-medium">Updated demographic and infrastructure data.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-100 dark:border-gray-700 text-center shadow-sm hover:border-primary transition-all">
                <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined">{stat.icon}</span>
                </div>
                <p className="text-xl font-black text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Panchayat Members */}
        <section className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-gray-900 dark:text-white">{t.structureTitle}</h2>
              <p className="text-gray-500 font-medium">Dedicated leaders serving the village community.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {members.map((member) => (
              <div key={member.id} className="bg-white dark:bg-gray-800 p-6 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 text-center group transition-all hover:shadow-xl">
                <div className="relative size-32 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-primary/20 group-hover:border-primary transition-all"></div>
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="size-full rounded-full object-cover p-1.5"
                  />
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{member.name}</h4>
                <div className="inline-block px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-900 text-[10px] font-black uppercase tracking-widest text-primary mb-4">
                  {t.roles[member.roleKey]} {member.wardNumber ? `- Ward ${member.wardNumber}` : ''}
                </div>
                {member.contact && (
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
                    <span className="material-symbols-outlined text-sm">call</span>
                    {member.contact}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Location Section */}
        <section className="space-y-10">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">location_on</span>
            {t.locationTitle}
          </h2>
          <div className="bg-gray-200 dark:bg-gray-800 h-[400px] rounded-[2.5rem] overflow-hidden relative border border-gray-100 dark:border-gray-700">
            {/* Map Placeholder */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gray-900/40 backdrop-blur-sm z-10">
              <div className="size-16 rounded-2xl bg-white text-primary flex items-center justify-center mb-4 shadow-2xl">
                <span className="material-symbols-outlined text-3xl">map</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-2">Panchayat Map</h3>
              <p className="text-white/80 max-w-md">Detailed topographic and administrative map available for offline viewing at Panchayat Bhawan.</p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
              alt="Map Background" 
              className="w-full h-full object-cover"
            />
          </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;
