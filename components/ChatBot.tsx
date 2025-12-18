
import React, { useState, useRef, useEffect } from 'react';
import { getPanchayatAssistantResponse } from '../geminiService';
import { translations, Language } from '../i18n';

interface ChatBotProps {
  language: Language;
}

const ChatBot: React.FC<ChatBotProps> = ({ language: initialLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatLanguage, setChatLanguage] = useState<Language>(initialLanguage);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  
  const t = translations[chatLanguage].chatbot;
  
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string, sources?: any[]}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync with global language changes if the chat is reset or specifically when global lang changes
  useEffect(() => {
    setChatLanguage(initialLanguage);
  }, [initialLanguage]);

  useEffect(() => {
    // Reset or update welcome message when chat language changes
    setMessages([
      { role: 'bot', text: t.welcome }
    ]);
  }, [chatLanguage, t.welcome]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const result = await getPanchayatAssistantResponse(userMsg, chatLanguage);
    setMessages(prev => [...prev, { role: 'bot', text: result.text || '', sources: result.sources }]);
    setLoading(false);
  };

  const languages: Language[] = ['English', 'Hindi', 'Marathi', 'Gujarati'];

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-[350px] max-h-[550px] h-[75vh] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col overflow-hidden animate-scale-in">
          {/* Header */}
          <div className="p-5 bg-primary text-white flex items-center justify-between shadow-md relative">
            <div className="flex items-center gap-3">
              <div className="size-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <span className="material-symbols-outlined text-[24px]">smart_toy</span>
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-tight">{t.assistantName}</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse"></span>
                  <p className="text-[9px] opacity-80 uppercase font-black tracking-widest">{t.tag}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button 
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className="size-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  title="Change Language"
                >
                  <span className="material-symbols-outlined text-[18px]">translate</span>
                </button>
                {langMenuOpen && (
                  <div className="absolute right-0 top-10 w-32 bg-white dark:bg-gray-700 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-600 py-1 z-20 overflow-hidden animate-slide-up">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setChatLanguage(lang);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-xs font-bold transition-colors ${
                          chatLanguage === lang 
                            ? 'bg-primary/10 text-primary' 
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-1 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          </div>

          {/* Current Language Indicator */}
          <div className="px-5 py-2 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-700 flex items-center justify-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-tighter text-gray-400">Communicating in:</span>
            <span className="text-[10px] font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-full">{chatLanguage}</span>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-5 bg-gray-50/30 dark:bg-gray-900/10">
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[90%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/10 font-medium' 
                    : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-100 dark:border-gray-600 shadow-sm'
                }`}>
                  {m.text}
                </div>
                
                {/* Grounding Sources */}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 flex flex-col gap-1.5 w-full max-w-[90%] px-1">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest px-1">Sources & Links</p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((s, si) => {
                        const link = s.web?.uri || s.maps?.uri;
                        const title = s.web?.title || s.maps?.title || `Ref ${si + 1}`;
                        if (!link) return null;
                        return (
                          <a 
                            key={si}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 px-3 py-1 rounded-lg text-primary font-bold hover:border-primary transition-all flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[12px]">link</span>
                            {title.length > 20 ? title.substring(0, 17) + '...' : title}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-700 p-4 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-600 flex gap-1.5">
                  <div className="size-1.5 rounded-full bg-primary animate-bounce"></div>
                  <div className="size-1.5 rounded-full bg-primary animate-bounce delay-75"></div>
                  <div className="size-1.5 rounded-full bg-primary animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-gray-50 dark:bg-gray-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary px-4 h-11 transition-all"
              placeholder={t.placeholder}
            />
            <button 
              onClick={handleSend} 
              disabled={loading || !input.trim()}
              className="bg-primary text-white size-11 rounded-xl hover:bg-green-600 disabled:opacity-50 disabled:hover:bg-primary transition-all flex items-center justify-center shadow-lg shadow-primary/20"
            >
              <span className="material-symbols-outlined font-bold">send</span>
            </button>
          </div>
        </div>
      )}

      {/* Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="size-14 rounded-full bg-primary text-white shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <span className="material-symbols-outlined text-3xl font-bold">{isOpen ? 'close' : 'chat'}</span>
      </button>
    </div>
  );
};

export default ChatBot;
