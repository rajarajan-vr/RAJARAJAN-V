
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';
import { ICONS } from '../constants';

const LegalAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello, I'm Rajarajan's virtual legal assistant. How can I help you understand International Law or Rajarajan's legal background today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState<'fast' | 'complex'>('fast');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const response = await geminiService.chat([...messages, userMsg], mode);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col h-[600px] overflow-hidden">
      <div className="bg-slate-900 p-4 text-white">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <ICONS.Message />
            <h3 className="font-semibold">Legal Insight Assistant</h3>
          </div>
          <div className="flex bg-slate-800 p-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            <button 
              onClick={() => setMode('fast')}
              className={`px-3 py-1 rounded-md transition-all ${mode === 'fast' ? 'bg-slate-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Fast
            </button>
            <button 
              onClick={() => setMode('complex')}
              className={`px-3 py-1 rounded-md transition-all ${mode === 'complex' ? 'bg-indigo-600 text-white shadow-inner' : 'text-slate-400 hover:text-white'}`}
            >
              Pro Thinking
            </button>
          </div>
        </div>
        <p className="text-[10px] text-slate-400 italic">
          {mode === 'complex' 
            ? 'Using Gemini 3 Pro with Deep Thinking for complex legal reasoning.' 
            : 'Using Gemini Flash Lite for quick responses.'}
        </p>
      </div>
      
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-lg text-sm ${
              m.role === 'user' 
                ? 'bg-slate-800 text-white rounded-br-none' 
                : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none shadow-sm whitespace-pre-wrap'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-lg border border-slate-200 animate-pulse text-xs text-slate-400 flex items-center space-x-2">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce delay-150"></div>
              </div>
              <span>{mode === 'complex' ? 'Rajarajan\'s assistant is thinking deeply...' : 'Processing...'}</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={mode === 'complex' ? "Describe a complex legal scenario..." : "Ask a quick question..."}
            className="flex-1 text-sm border border-slate-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-slate-900 outline-none transition-all"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className={`p-3 rounded-lg transition-all disabled:opacity-50 ${mode === 'complex' ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg' : 'bg-slate-900 hover:bg-slate-800 text-white shadow-lg'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </div>
        <div className="flex justify-between items-center mt-3">
          <p className="text-[9px] text-slate-400 uppercase tracking-widest">Informational Use Only</p>
          {mode === 'complex' && <span className="text-[9px] bg-indigo-100 text-indigo-700 font-bold px-2 py-0.5 rounded">Enhanced Analysis</span>}
        </div>
      </div>
    </div>
  );
};

export default LegalAssistant;
