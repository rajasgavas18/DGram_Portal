
import React from 'react';
import { TouristPlace } from '../types';

const TourismPage: React.FC = () => {
  const places: TouristPlace[] = [
    {
      id: '1',
      name: 'Ancient Shiva Temple',
      category: 'religious',
      description: 'Built in the 12th century, this architectural marvel features intricate stone carvings and serves as the village spiritual center.',
      imageUrl: 'https://picsum.photos/seed/temple/600/400',
      location: 'Main Market Road, Ward 4',
      timings: '5:00 AM - 8:00 PM'
    },
    {
      id: '2',
      name: 'Heritage Stepwell',
      category: 'historical',
      description: 'A historic 18th-century stepwell used for water harvesting, known for its geometric symmetry and cooler subterranean atmosphere.',
      imageUrl: 'https://picsum.photos/seed/stepwell/600/400',
      location: 'North Village Boundary',
      timings: 'Sunrise - Sunset'
    },
    {
      id: '3',
      name: 'Gram Lake Park',
      category: 'nature',
      description: 'A serene lake area developed into a nature park with walking trails and a sanctuary for local bird species.',
      imageUrl: 'https://picsum.photos/seed/lake/600/400',
      location: 'East Rampur',
      timings: '6:00 AM - 7:00 PM'
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="relative h-[400px] flex items-center justify-center text-center p-8 bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/tourism/1200/600" 
            alt="Tourism Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/90 text-white text-xs font-bold uppercase tracking-widest mb-6">
            <span className="material-symbols-outlined text-sm">temple_hindu</span>
            Village Heritage
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">Discover Rampur</h1>
          <p className="text-lg md:text-xl text-gray-200">Explore the ancient temples, rich history, and natural beauty of our ancestral land.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place) => (
            <div key={place.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/70 backdrop-blur px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-primary">
                    {place.category === 'religious' ? 'temple_hindu' : place.category === 'nature' ? 'park' : 'history_edu'}
                  </span>
                  <span className="capitalize">{place.category}</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{place.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-1">{place.description}</p>
                
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                    {place.location}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                    {place.timings}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TourismPage;
