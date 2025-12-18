
import React, { useState } from 'react';
import { VillageInfo } from '../types';

interface AdminVillageInfoPageProps {
  info: VillageInfo;
  setInfo: (info: VillageInfo) => void;
}

const AdminVillageInfoPage: React.FC<AdminVillageInfoPageProps> = ({ info, setInfo }) => {
  const [editInfo, setEditInfo] = useState(info);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setInfo(editInfo);
      setIsSaving(false);
      alert('Village profile updated successfully!');
    }, 1000);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Village Profile</h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Edit the core identity and data of Rampur.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="p-8 space-y-8">
          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Village History & Narrative</h3>
            <textarea 
              rows={6}
              value={editInfo.history}
              onChange={e => setEditInfo({...editInfo, history: e.target.value})}
              className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-50 dark:border-gray-700">
            {[
              { label: 'Population', key: 'population' },
              { label: 'Literacy', key: 'literacy' },
              { label: 'Households', key: 'households' },
              { label: 'Area', key: 'area' },
            ].map((field) => (
              <div key={field.key} className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">{field.label}</label>
                <input 
                  value={(editInfo as any)[field.key]}
                  onChange={e => setEditInfo({...editInfo, [field.key]: e.target.value})}
                  className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border-none text-xs font-bold"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-gray-50 dark:border-gray-700">
            <h3 className="text-sm font-black uppercase tracking-widest text-primary">Geographic Data</h3>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500">Map Center Coordinates</label>
              <input 
                value={editInfo.mapCoordinates}
                onChange={e => setEditInfo({...editInfo, mapCoordinates: e.target.value})}
                className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none"
              />
            </div>
          </div>
        </div>

        <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-t border-gray-100 dark:border-gray-700 flex justify-end">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="px-8 py-3 bg-primary text-white font-black rounded-xl shadow-lg flex items-center gap-2"
          >
            {isSaving ? 'Updating...' : 'Save Village Data'}
            {!isSaving && <span className="material-symbols-outlined">save</span>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminVillageInfoPage;
