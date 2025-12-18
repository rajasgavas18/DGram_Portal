
import React, { useState } from 'react';
import { Notice } from '../types';
import { generateDraftNotice } from '../geminiService';

interface NoticesPageProps {
  notices: Notice[];
  addNotice: (n: Notice) => void;
  deleteNotice: (id: string) => void;
  updateNotice: (n: Notice) => void;
}

const NoticesPage: React.FC<NoticesPageProps> = ({ notices, addNotice, deleteNotice, updateNotice }) => {
  const [topic, setTopic] = useState('');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);

  const handleAiDraft = async () => {
    if (!topic) return;
    setLoading(true);
    const content = await generateDraftNotice(topic);
    if (content) setDraft(content);
    setLoading(false);
  };

  const publishDraft = () => {
    if (!draft) return;
    const lines = draft.split('\n');
    const title = lines[0].replace(/Title:?\s*/i, '') || "Notice Draft";
    
    addNotice({
      id: `N-${Date.now()}`,
      title,
      category: 'Public Awareness',
      date: new Date().toLocaleDateString(),
      content: draft,
      status: 'published'
    });
    setDraft('');
    setTopic('');
  };

  const handleEditSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingNotice) {
      updateNotice(editingNotice);
      setEditingNotice(null);
    }
  };

  const toggleStatus = (notice: Notice) => {
    const newStatus = notice.status === 'published' ? 'draft' : 'published';
    updateNotice({ ...notice, status: newStatus });
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Notice Board</h1>
          <p className="text-gray-500 dark:text-gray-400">Official village announcements and tenders.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Active Notices</h3>
          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
            <div className="divide-y divide-gray-50 dark:divide-gray-700">
              {notices.map((n) => (
                <div key={n.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center text-gray-400">
                      <span className="material-symbols-outlined">campaign</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors">{n.title}</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                        <span className="font-bold uppercase tracking-widest text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">{n.category}</span>
                        <span>•</span>
                        {n.date}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleStatus(n)}
                      className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all ${
                        n.status === 'published' 
                        ? 'border-green-100 bg-green-50 text-green-600' 
                        : 'border-gray-100 bg-gray-50 text-gray-400'
                      }`}
                    >
                      {n.status === 'published' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button onClick={() => setEditingNotice(n)} className="p-2 text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                    <button onClick={() => deleteNotice(n.id)} className="p-2 text-gray-400 hover:text-red-500"><span className="material-symbols-outlined text-[20px]">delete</span></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm h-fit">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">smart_toy</span>
            AI Notice Assistant
          </h3>
          <p className="text-sm text-gray-500 mb-6">Type a topic and let AI draft the notice for you.</p>
          
          <div className="space-y-4">
            <textarea 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full h-24 p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border-none focus:ring-2 focus:ring-primary text-sm outline-none"
              placeholder="e.g. Village vaccination drive next Monday at the health center"
            />
            <button 
              onClick={handleAiDraft}
              disabled={loading || !topic}
              className="w-full py-3 bg-secondary hover:bg-orange-600 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-500/10"
            >
              {loading ? 'Drafting...' : 'Generate AI Draft'}
            </button>
          </div>

          {draft && (
            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700 animate-fade-in">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Drafted Content</p>
              <div className="text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 p-4 rounded-xl whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                {draft}
              </div>
              <button onClick={publishDraft} className="w-full mt-4 py-3 bg-primary text-white font-bold rounded-xl shadow-md">
                Publish this Notice
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editingNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">Edit Notice</h3>
              <button onClick={() => setEditingNotice(null)} className="text-gray-400 hover:text-red-500">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleEditSave} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Title</label>
                  <input required value={editingNotice.title} onChange={e => setEditingNotice({...editingNotice, title: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase tracking-widest text-gray-400">Category</label>
                  <input required value={editingNotice.category} onChange={e => setEditingNotice({...editingNotice, category: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Content</label>
                <textarea rows={6} required value={editingNotice.content} onChange={e => setEditingNotice({...editingNotice, content: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary text-sm" />
              </div>
              <button type="submit" className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl hover:bg-green-600 transition-all">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NoticesPage;
