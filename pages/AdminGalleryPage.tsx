
import React, { useState, useRef } from 'react';
import { GalleryItem } from '../types';

interface AdminGalleryPageProps {
  gallery: GalleryItem[];
  addItem: (g: GalleryItem) => void;
  deleteItem: (id: string) => void;
}

const AdminGalleryPage: React.FC<AdminGalleryPageProps> = ({ gallery, addItem, deleteItem }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [previewingItem, setPreviewingItem] = useState<GalleryItem | null>(null);
  const [formData, setFormData] = useState<Partial<GalleryItem>>({ category: 'Event' });
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreviewUrl(base64String);
        setFormData(prev => ({ ...prev, imageUrl: base64String }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.imageUrl) {
      alert("Please select an image first");
      return;
    }

    setIsUploading(true);
    setTimeout(() => {
      addItem({
        ...formData,
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        imageUrl: formData.imageUrl
      } as GalleryItem);
      setIsUploading(false);
      setIsModalOpen(false);
      setFormData({ category: 'Event' });
      setPreviewUrl(null);
    }, 800);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Village Gallery</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Visual record of village growth and celebrations.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-3.5 bg-secondary text-white font-black rounded-2xl shadow-xl shadow-secondary/20 flex items-center gap-2 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">upload</span>
          Upload Photo
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {gallery.map((item) => (
          <div key={item.id} className="relative aspect-square rounded-[2rem] overflow-hidden group border border-gray-100 dark:border-gray-800 shadow-sm">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">{item.category}</p>
              <h4 className="text-white font-bold text-sm mb-4 leading-tight">{item.title}</h4>
              <div className="flex gap-2">
                <button 
                  onClick={() => setPreviewingItem(item)}
                  className="size-10 bg-white/20 hover:bg-white/40 text-white rounded-xl flex items-center justify-center backdrop-blur-md transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">visibility</span>
                </button>
                <button 
                  onClick={() => { if(confirm('Remove this photo?')) deleteItem(item.id); }}
                  className="size-10 bg-white/20 hover:bg-red-500 text-white rounded-xl flex items-center justify-center backdrop-blur-md transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">Upload Gallery Photo</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUploadSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Photo Title</label>
                <input required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Village Fair 2024" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                  <option value="Festival">Festival</option>
                  <option value="Development">Development</option>
                  <option value="Temple">Temple</option>
                  <option value="Event">Event</option>
                </select>
              </div>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="p-8 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-2 bg-gray-50 dark:bg-gray-900/20 cursor-pointer hover:bg-gray-100 transition-all relative overflow-hidden h-40"
              >
                {previewUrl ? (
                  <img src={previewUrl} className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Preview" />
                ) : null}
                <div className="relative z-10 flex flex-col items-center">
                  <span className="material-symbols-outlined text-[32px] text-gray-400">add_photo_alternate</span>
                  <span className="text-[10px] font-black uppercase text-gray-400">{previewUrl ? 'Change Image' : 'Select Image File'}</span>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange}
                />
              </div>

              <button disabled={isUploading} className="w-full py-4 bg-secondary text-white font-black rounded-2xl shadow-xl shadow-secondary/20 hover:scale-[1.02] transition-all mt-4">
                {isUploading ? 'Uploading Image...' : 'Finish Upload'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Image Previewer / Lightbox */}
      {previewingItem && (
        <div 
          className="fixed inset-0 z-[120] bg-black/95 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setPreviewingItem(null)}
        >
          <div 
            className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setPreviewingItem(null)}
              className="absolute -top-10 right-0 p-2 text-white hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="text-xs font-black uppercase tracking-widest">Close</span>
              <span className="material-symbols-outlined">close</span>
            </button>
            
            <div className="w-full h-[80vh] flex items-center justify-center relative overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl">
              <img 
                src={previewingItem.imageUrl} 
                alt={previewingItem.title} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
            
            <div className="mt-8 text-center space-y-2">
              <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                {previewingItem.category}
              </span>
              <h3 className="text-2xl font-black text-white">{previewingItem.title}</h3>
              <p className="text-gray-500 font-bold">{previewingItem.date}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGalleryPage;
