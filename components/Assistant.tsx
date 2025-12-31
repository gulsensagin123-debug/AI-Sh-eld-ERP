
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, ShieldCheck } from 'lucide-react';
import { mockChat } from '../services/geminiService';

import ElectricBorder from './ElectricBorder';

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: 'Sistem güvenli. Ben AI SHIELD SİBER ASİSTAN. Reklam sahtekarlığı analizi, stok projeksiyonları ve siber bütçe yönetimi konularında komutlarınızı bekliyorum.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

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

    try {
      const response = await mockChat(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Protokol hatası. Lütfen tekrar deneyin.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 h-[calc(100vh-12rem)] flex flex-col max-w-4xl mx-auto">
      <header className="mb-6 flex items-center gap-5">
        <div className="bg-cyan-500 p-4 rounded-[20px] electric-glow shadow-[0_0_20px_rgba(0,242,255,0.3)]">
          <Bot className="text-slate-950" size={28} />
        </div>
        <div>
          <h2 className="orbitron text-3xl font-black text-white flex items-center gap-3 tracking-tighter uppercase">
            SİBER <span className="text-glow-blue">ASİSTAN</span> <Sparkles size={20} className="text-cyan-400 animate-pulse" />
          </h2>
          <p className="text-cyan-400/60 orbitron text-[10px] font-bold tracking-[0.2em] uppercase">Neural_Link v4.0 // Secure_Mode</p>
        </div>
      </header>

      <ElectricBorder color="#00f2ff" speed={2} chaos={0.3} style={{ width: '100%', borderRadius: '32px', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
        <div
          ref={scrollRef}
          className="flex-1 glass rounded-[32px] p-8 overflow-y-auto space-y-6 border border-cyan-500/10 custom-scrollbar shadow-inner h-full"
        >
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}>
              <div className={`flex gap-4 max-w-[85%] ${msg.role === 'ai' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 ${msg.role === 'ai' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-slate-800 text-slate-400 border border-white/5'
                  }`}>
                  {msg.role === 'ai' ? <ShieldCheck size={20} /> : <User size={20} />}
                </div>
                <div className={`p-5 rounded-3xl text-sm leading-relaxed ${msg.role === 'ai'
                    ? 'bg-cyan-500/5 text-slate-200 border border-cyan-500/10 shadow-sm'
                    : 'bg-cyan-500 text-slate-950 font-bold orbitron shadow-[0_0_15px_rgba(0,242,255,0.2)]'
                  }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-cyan-500/10 p-4 rounded-2xl flex gap-2 border border-cyan-500/20">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>
      </ElectricBorder>

      <div className="glass p-3 rounded-[24px] flex gap-3 border border-cyan-500/30 group focus-within:border-cyan-400 transition-all shadow-[0_0_20px_rgba(0,242,255,0.05)]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Komut giriniz veya analiz isteyiniz..."
          className="bg-transparent border-none focus:ring-0 text-white w-full py-3 px-5 orbitron text-xs tracking-wider"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 p-4 rounded-2xl transition-all disabled:opacity-50 electric-glow active:scale-95"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default Assistant;
