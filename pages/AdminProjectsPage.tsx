
import React, { useState, useRef } from 'react';
import { DevelopmentProject } from '../types';

interface AdminProjectsPageProps {
  projects: DevelopmentProject[];
  addProject: (p: DevelopmentProject) => void;
  updateProject: (p: DevelopmentProject) => void;
  deleteProject: (id: string) => void;
}

const AdminProjectsPage: React.FC<AdminProjectsPageProps> = ({ projects, addProject, updateProject, deleteProject }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingProject, setViewingProject] = useState<DevelopmentProject | null>(null);
  const [editingProject, setEditingProject] = useState<DevelopmentProject | null>(null);
  const [formData, setFormData] = useState<Partial<DevelopmentProject>>({ 
    category: 'Infrastructure', 
    status: 'Ongoing', 
    progress: 0 
  });
  
  const beforeImgRef = useRef<HTMLInputElement>(null);
  const afterImgRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'beforeImage' | 'afterImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (editingProject) {
          setEditingProject({ ...editingProject, [field]: base64String });
        } else {
          setFormData(prev => ({ ...prev, [field]: base64String }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProject) {
      updateProject({ ...editingProject, ...formData } as DevelopmentProject);
    } else {
      addProject({
        ...formData,
        id: `P-${Date.now()}`,
        beforeImage: formData.beforeImage || 'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=600&q=80',
        startDate: new Date().toISOString().split('T')[0],
      } as DevelopmentProject);
    }
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleEdit = (p: DevelopmentProject) => {
    setEditingProject(p);
    setFormData(p);
    setIsModalOpen(true);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Project Management</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Track development works, budgets, and village progress.</p>
        </div>
        <button 
          onClick={() => { setEditingProject(null); setFormData({category:'Infrastructure', status:'Ongoing', progress:0}); setIsModalOpen(true); }}
          className="bg-primary text-white font-black py-3 px-8 rounded-2xl flex items-center gap-2 shadow-xl shadow-primary/20 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">add_task</span>
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.id} className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm group hover:border-primary transition-all flex flex-col">
            <div className="h-40 bg-gray-200 relative overflow-hidden">
              <img src={p.afterImage || p.beforeImage} alt={p.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded-lg text-[10px] font-black uppercase text-primary">
                {p.category}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{p.name}</h3>
                <span className="text-xs font-black text-primary">{p.budget}</span>
              </div>
              
              <div className="mb-6 space-y-2">
                <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>Progress</span>
                  <span>{p.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${p.progress}%` }}></div>
                </div>
              </div>

              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50 dark:border-gray-700">
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${p.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                  {p.status}
                </span>
                <div className="flex gap-1">
                  <button 
                    onClick={() => setViewingProject(p)}
                    className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                  <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-[20px]">edit</span>
                  </button>
                  <button onClick={() => { if(confirm('Delete project?')) deleteProject(p.id); }} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center sticky top-0 z-10">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">{editingProject ? 'Edit Project' : 'Initiate New Project'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Project Title</label>
                <input required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Solar Street Light Install" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Before Image</label>
                  <div 
                    onClick={() => beforeImgRef.current?.click()}
                    className="h-24 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-1 bg-gray-50 dark:bg-gray-900/20 cursor-pointer overflow-hidden relative"
                  >
                    { (editingProject?.beforeImage || formData.beforeImage) && <img src={editingProject?.beforeImage || formData.beforeImage} className="absolute inset-0 w-full h-full object-cover opacity-50" /> }
                    <span className="material-symbols-outlined text-gray-400 text-[20px] relative z-10">history</span>
                    <span className="text-[8px] font-black uppercase text-gray-400 relative z-10">Select Before</span>
                    <input type="file" ref={beforeImgRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'beforeImage')} />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">After Image (Optional)</label>
                  <div 
                    onClick={() => afterImgRef.current?.click()}
                    className="h-24 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl flex flex-col items-center justify-center gap-1 bg-gray-50 dark:bg-gray-900/20 cursor-pointer overflow-hidden relative"
                  >
                    { (editingProject?.afterImage || formData.afterImage) && <img src={editingProject?.afterImage || formData.afterImage} className="absolute inset-0 w-full h-full object-cover opacity-50" /> }
                    <span className="material-symbols-outlined text-gray-400 text-[20px] relative z-10">auto_awesome</span>
                    <span className="text-[8px] font-black uppercase text-gray-400 relative z-10">Select After</span>
                    <input type="file" ref={afterImgRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'afterImage')} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Budget Estimate</label>
                  <input required value={formData.budget || ''} onChange={e => setFormData({...formData, budget: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. ₹5 Lakhs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                    <option>Infrastructure</option>
                    <option>Water</option>
                    <option>Education</option>
                    <option>Energy</option>
                    <option>Health</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Status</label>
                  <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value as any})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                    <option>Proposed</option>
                    <option>Ongoing</option>
                    <option>Completed</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Progress ({formData.progress}%)</label>
                  <input type="range" min="0" max="100" value={formData.progress} onChange={e => setFormData({...formData, progress: parseInt(e.target.value)})} className="w-full h-10 mt-2 accent-primary" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Brief Description</label>
                <textarea value={formData.description || ''} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" rows={2} />
              </div>
              <button className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all mt-4">
                {editingProject ? 'Update Project' : 'Launch Project'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Detailed View Modal */}
      {viewingProject && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-900 w-full max-w-4xl h-[85vh] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">{viewingProject.name}</h3>
                <p className="text-xs text-primary font-black uppercase tracking-widest">{viewingProject.category} • Budget: {viewingProject.budget}</p>
              </div>
              <button onClick={() => setViewingProject(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Baseline State (Before)</p>
                    <div className="h-64 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800">
                       <img src={viewingProject.beforeImage} alt="Before" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Current State (After)</p>
                    <div className="h-64 rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-black/20 flex items-center justify-center">
                       {viewingProject.afterImage ? (
                         <img src={viewingProject.afterImage} alt="After" className="w-full h-full object-cover" />
                       ) : (
                         <div className="text-center p-6 text-gray-400">
                            <span className="material-symbols-outlined text-4xl mb-2">pending_actions</span>
                            <p className="text-xs font-bold uppercase tracking-widest">After photo not yet uploaded</p>
                         </div>
                       )}
                    </div>
                  </div>
               </div>

               <div className="space-y-4">
                  <h4 className="font-black text-gray-900 dark:text-white uppercase tracking-tight">Project Summary</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl">
                    {viewingProject.description}
                  </p>
                  
                  <div className="flex justify-between items-center p-6 border border-gray-100 dark:border-gray-800 rounded-2xl">
                     <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</p>
                        <span className={`text-sm font-black uppercase ${viewingProject.status === 'Completed' ? 'text-green-500' : 'text-orange-500'}`}>
                           {viewingProject.status}
                        </span>
                     </div>
                     <div className="text-right">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Progress</p>
                        <span className="text-xl font-black text-primary">{viewingProject.progress}%</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="p-8 border-t border-gray-100 dark:border-gray-800 flex justify-end">
               <button onClick={() => setViewingProject(null)} className="px-10 py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black rounded-2xl text-xs uppercase tracking-widest">
                  Close Preview
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjectsPage;
