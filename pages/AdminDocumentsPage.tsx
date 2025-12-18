
import React, { useState, useRef, useEffect } from 'react';
import { PublicDocument } from '../types';

interface AdminDocumentsPageProps {
  documents: PublicDocument[];
  addDoc: (d: PublicDocument) => void;
  deleteDoc: (id: string) => void;
}

const AdminDocumentsPage: React.FC<AdminDocumentsPageProps> = ({ documents, addDoc, deleteDoc }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewingDoc, setViewingDoc] = useState<PublicDocument | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<PublicDocument>>({ type: 'Form' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convert base64 to Blob URL to prevent Chrome from blocking large Data URIs in iframes
  useEffect(() => {
    if (viewingDoc?.content) {
      try {
        const base64Parts = viewingDoc.content.split(',');
        const contentType = base64Parts[0].split(':')[1].split(';')[0];
        const base64 = base64Parts[1];
        
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: contentType });
        const url = URL.createObjectURL(blob);
        
        setBlobUrl(url);
        
        return () => {
          URL.revokeObjectURL(url);
          setBlobUrl(null);
        };
      } catch (e) {
        console.error("Error creating blob URL", e);
      }
    }
  }, [viewingDoc]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (!formData.title) {
        setFormData(prev => ({ ...prev, title: file.name.split('.').slice(0, -1).join('.') }));
      }
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      alert("Please select a file to upload.");
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;
      addDoc({
        ...formData,
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        fileSize: `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`,
        content: base64Data
      } as PublicDocument);
      
      setIsUploading(false);
      setIsModalOpen(false);
      setFormData({ type: 'Form' });
      setSelectedFile(null);
    };
    reader.readAsDataURL(selectedFile);
  };

  return (
    <div className="p-8 space-y-8 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Downloads & Forms</h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Publish official PDFs and application templates.</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ type: 'Form' });
            setSelectedFile(null);
            setIsModalOpen(true);
          }}
          className="px-8 py-3.5 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 flex items-center gap-2 hover:scale-105 transition-all"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Publish PDF
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] border border-gray-100 dark:border-gray-700 overflow-hidden shadow-sm">
        <div className="divide-y divide-gray-50 dark:divide-gray-700">
          {documents.length > 0 ? documents.map((doc) => (
            <div key={doc.id} className="p-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group">
              <div className="flex items-center gap-5">
                <div className="size-14 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-600 flex items-center justify-center transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-[28px]">picture_as_pdf</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{doc.title}</h4>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">
                    {doc.type} • {doc.date} • {doc.fileSize}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setViewingDoc(doc)}
                  className="p-2 text-gray-400 hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">visibility</span>
                </button>
                <button 
                  onClick={() => { if(confirm('Delete document?')) deleteDoc(doc.id); }}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <span className="material-symbols-outlined text-[22px]">delete</span>
                </button>
              </div>
            </div>
          )) : (
            <div className="p-20 text-center text-gray-400 italic">No documents published yet.</div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl animate-scale-in">
            <div className="p-8 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-black text-gray-900 dark:text-white">Publish Document</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUploadSubmit} className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Document Title</label>
                <input required value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary" placeholder="e.g. Caste Certificate Form No. 4" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Document Type</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border-none outline-none focus:ring-2 focus:ring-primary font-bold">
                  <option value="Form">Application Form</option>
                  <option value="Notice">Official Notice</option>
                  <option value="Circular">Government Circular</option>
                </select>
              </div>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`p-10 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all ${
                  selectedFile 
                  ? 'border-primary bg-primary/5' 
                  : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/20 hover:bg-gray-100'
                }`}
              >
                <span className={`material-symbols-outlined text-[32px] ${selectedFile ? 'text-primary' : 'text-gray-400'}`}>
                  {selectedFile ? 'task' : 'picture_as_pdf'}
                </span>
                <div className="text-center">
                  <p className={`text-[10px] font-black uppercase ${selectedFile ? 'text-primary' : 'text-gray-400'}`}>
                    {selectedFile ? selectedFile.name : 'Select PDF Attachment'}
                  </p>
                  {selectedFile && (
                    <p className="text-[9px] text-gray-400 mt-0.5">
                      {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept=".pdf,.doc,.docx" 
                  onChange={handleFileChange} 
                />
              </div>

              <button disabled={isUploading || !selectedFile} className="w-full py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 disabled:opacity-50 hover:scale-[1.02] transition-all mt-4">
                {isUploading ? 'Publishing File...' : 'Add to Public Board'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewingDoc && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-white dark:bg-gray-900 w-full max-w-5xl h-[90vh] rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col animate-scale-in">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-red-500">picture_as_pdf</span>
                <h3 className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{viewingDoc.title}</h3>
              </div>
              <button onClick={() => setViewingDoc(null)} className="p-2 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="flex-1 bg-gray-100 dark:bg-black/40 overflow-hidden p-4">
              {blobUrl ? (
                <iframe 
                  src={blobUrl} 
                  className="w-full h-full rounded-xl border border-gray-200 dark:border-gray-800"
                  title={viewingDoc.title}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                  <div className="size-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                  <p className="font-bold">Preparing safe preview...</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3 bg-white dark:bg-gray-900">
               <button 
                 onClick={() => {
                   const link = document.createElement('a');
                   link.href = blobUrl || '';
                   link.download = viewingDoc.title;
                   link.click();
                 }}
                 className="px-6 py-2 bg-primary text-white font-black rounded-xl text-xs uppercase tracking-widest"
               >
                 Download File
               </button>
               <button onClick={() => setViewingDoc(null)} className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-500 font-black rounded-xl text-xs uppercase tracking-widest">
                 Close
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDocumentsPage;
