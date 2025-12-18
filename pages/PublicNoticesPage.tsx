
import React, { useState } from 'react';
import { Notice } from '../types';

interface PublicNoticesPageProps {
  notices: Notice[];
}

const PublicNoticesPage: React.FC<PublicNoticesPageProps> = ({ notices }) => {
  const publishedNotices = notices.filter(n => n.status === 'published');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = (notice: Notice) => {
    setDownloadingId(notice.id);
    
    // Simulate generation delay
    setTimeout(() => {
      // Simulate file download by creating a mock blob
      const content = `DGram Public Notice\n\nTitle: ${notice.title}\nDate: ${notice.date}\nCategory: ${notice.category}\n\n${notice.content}`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${notice.title.replace(/\s+/g, '_')}_Notice.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      setDownloadingId(null);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-10 py-12 min-h-screen">
      <div className="flex flex-col gap-2 mb-10">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white">Public Notice Board</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">Official announcements and community updates from Gram Panchayat Rampur.</p>
      </div>

      {publishedNotices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedNotices.map((notice) => (
            <div key={notice.id} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-700 transition-all group flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                  {notice.category}
                </span>
                <span className="text-xs font-bold text-gray-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  {notice.date}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-primary transition-colors">
                {notice.title}
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-8 flex-1 line-clamp-4">
                {notice.content}
              </p>
              <button 
                onClick={() => handleDownload(notice)}
                disabled={!!downloadingId}
                className={`w-full py-3 rounded-xl border border-gray-100 dark:border-gray-700 text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                  downloadingId === notice.id 
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-400' 
                  : 'text-gray-500 dark:text-gray-300 hover:bg-primary hover:text-white hover:border-primary'
                }`}
              >
                {downloadingId === notice.id ? (
                  <>
                    <div className="size-4 border-2 border-gray-300 border-t-primary rounded-full animate-spin"></div>
                    Generating PDF...
                  </>
                ) : (
                  <>
                    Download PDF
                    <span className="material-symbols-outlined text-sm">download</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-3xl border border-dashed border-gray-200 dark:border-gray-700">
          <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">campaign</span>
          <p className="text-gray-500 font-medium">No active notices at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default PublicNoticesPage;
