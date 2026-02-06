
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { getSolutionArchitecture } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Marhaba! I am your Seven Shores Technical Guide. How can we transform your computer systems today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const responseText = await getSolutionArchitecture(userMsg);
    setMessages(prev => [...prev, { role: 'model', text: responseText || 'An error occurred.' }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="glass w-[90vw] md:w-[400px] h-[500px] rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-amber-500/20">
          {/* Header */}
          <div className="p-4 bg-amber-500 text-black flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-bold">Seven Shores AI Architect</span>
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl flex gap-2 ${msg.role === 'user' ? 'bg-amber-500 text-black' : 'bg-white/5 border border-white/10 text-white'}`}>
                  {msg.role === 'model' && <Bot className="w-5 h-5 flex-shrink-0 mt-1" />}
                  {msg.role === 'user' && <User className="w-5 h-5 flex-shrink-0 mt-1" />}
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl flex items-center gap-2 border border-white/10">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-xs text-gray-400">Consulting Architect...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 flex gap-2">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe your project requirements..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-amber-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading}
              className="p-2 bg-amber-500 rounded-full text-black hover:bg-amber-400 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-amber-500 p-4 rounded-full shadow-2xl hover:scale-110 transition-transform group relative"
        >
          <div className="absolute -top-12 -left-44 glass px-3 py-1 rounded-lg text-xs font-bold text-amber-500 hidden group-hover:block whitespace-nowrap border border-amber-500/30">
            Consult a Software Expert
          </div>
          <MessageSquare className="w-8 h-8 text-black" />
        </button>
      )}
    </div>
  );
};

export default AIChat;
