
import React, { useState, useRef } from 'react';
import { TouristPlace } from '../types';

interface AdminTourismPageProps {
  places: TouristPlace[];
  addPlace: (p: TouristPlace) => void;
  deletePlace: (id: string) => void;
  updatePlace: (p: TouristPlace) => void;
}

const AdminTourismPage: React.FC<AdminTourismPageProps> = ({ places, addPlace, deletePlace, updatePlace }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingPlace, setViewingPlace] = useState<TouristPlace | null>(null);
  const [editingPlace, setEditingPlace] = useState<TouristPlace | null>(null);
  const [formData, setFormData] = useState<Partial<TouristPlace>>({ category: 'religious' });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreviewUrl(base64String);
        if (editingPlace) {
          setEditingPlace({ ...editingPlace, imageUrl: base64String });
        } else {
          setFormData(prev => ({ ...prev, imageUrl: base64String }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPlace) {
      updatePlace(editingPlace);
      setEditingPlace(null);
    } else {
      addPlace({
        ...formData as TouristPlace,
        id: Date.now().toString(),
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
      });
      setIsModalOpen(false);
    }
    setPreviewUrl(null);
  };

  const openEdit = (place: TouristPlace) => {
    setEditingPlace(place);
    setPreviewUrl(place.imageUrl);
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Tourism Manager</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Manage temples, parks, and heritage sites.</p>
        </div>
        <button 
          onClick={() => { setEditingPlace(null); setFormData({category:'religious'}); setPreviewUrl(null); setIsModalOpen(true); }}
          className="px-8 py-3.5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-2 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">add</span>
          New Landmark
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {places.map((place) => (
          <div key={place.id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm group">
            <div className="h-48 overflow-hidden relative">
              <img src={place.imageUrl} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
                {place.category}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{place.name}</h3>
              <p className="text-xs text-gray-500 mb-6 line-clamp-2">{place.description}</p>
              <div className="flex justify-end gap-2 border-t border-gray-50 dark:border-gray-700 pt-4">
                <button 
                  onClick={() => setViewingPlace(place)}
                  className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                  title="View Site"
                >
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </button>
                <button onClick={() => openEdit(place)} className="p-2 text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button 
                  onClick={() => { if(confirm('Delete landmark?')) deletePlace(place.id); }}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center sticky top-0 z-10">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">
                {editingPlace ? 'Update Landmark' : 'Add Landmark'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Site Name</label>
                  <input required value={editingPlace ? editingPlace.name : formData.name || ''} onChange={e => editingPlace ? setEditingPlace({...editingPlace, name: e.target.value}) : setFormData({...formData, name: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category</label>
                  <select value={editingPlace ? editingPlace.category : formData.category} onChange={e => editingPlace ? setEditingPlace({...editingPlace, category: e.target.value}) : setFormData({...formData, category: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary">
                    <option value="religious">Religious</option>
                    <option value="historical">Historical</option>
                    <option value="nature">Nature</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Landmark Image</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="p-4 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-2 bg-gray-50 dark:bg-gray-900/20 cursor-pointer hover:bg-gray-100 transition-all relative overflow-hidden h-32"
                >
                  {previewUrl ? (
                    <img src={previewUrl} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Preview" />
                  ) : null}
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="material-symbols-outlined text-[24px] text-gray-400">image</span>
                    <span className="text-[10px] font-black uppercase text-gray-400">{previewUrl ? 'Change Image' : 'Select Landmark Image'}</span>
                  </div>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    onChange={handleFileChange}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Description</label>
                <textarea required rows={3} value={editingPlace ? editingPlace.description : formData.description || ''} onChange={e => editingPlace ? setEditingPlace({...editingPlace, description: e.target.value}) : setFormData({...formData, description: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Location</label>
                  <input required value={editingPlace ? editingPlace.location : formData.location || ''} onChange={e => editingPlace ? setEditingPlace({...editingPlace, location: e.target.value}) : setFormData({...formData, location: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Timings</label>
                  <input required value={editingPlace ? editingPlace.timings : formData.timings || ''} onChange={e => editingPlace ? setEditingPlace({...editingPlace, timings: e.target.value}) : setFormData({...formData, timings: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all mt-4">
                {editingPlace ? 'Update Entry' : 'Create Landmark'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* View/Lightbox Modal */}
      {viewingPlace && (
        <div className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-6 animate-fade-in" onClick={() => setViewingPlace(null)}>
          <div className="relative max-w-6xl w-full h-[90vh] flex flex-col md:flex-row bg-white dark:bg-gray-900 rounded-[3rem] overflow-hidden shadow-2xl animate-scale-in" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setViewingPlace(null)}
              className="absolute top-6 right-6 z-10 size-10 bg-black/20 hover:bg-red-500 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="flex-1 bg-gray-200 dark:bg-black overflow-hidden flex items-center justify-center">
              <img src={viewingPlace.imageUrl} alt={viewingPlace.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="w-full md:w-96 p-8 flex flex-col bg-white dark:bg-gray-900 overflow-y-auto">
               <div className="mb-8">
                  <span className="px-3 py-1 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-full">
                    {viewingPlace.category}
                  </span>
                  <h3 className="text-3xl font-black text-gray-900 dark:text-white mt-4 tracking-tight leading-tight">{viewingPlace.name}</h3>
               </div>
               
               <div className="flex-1 space-y-6">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Site History & Description</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{viewingPlace.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                     <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
                        <div>
                           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Address</p>
                           <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{viewingPlace.location}</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary text-[20px]">schedule</span>
                        <div>
                           <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Opening Hours</p>
                           <p className="text-xs font-bold text-gray-700 dark:text-gray-300">{viewingPlace.timings}</p>
                        </div>
                     </div>
                  </div>
               </div>
               
               <button onClick={() => setViewingPlace(null)} className="mt-10 w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl text-xs uppercase tracking-widest shadow-xl">
                  Close Site View
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTourismPage;
