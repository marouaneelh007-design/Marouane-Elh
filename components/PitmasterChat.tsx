import React, { useState, useRef, useEffect } from 'react';
import { chatWithPitmaster } from '../services/geminiService';
import { ChatMessage } from '../types';
import { MessageSquare, X, Send, ChefHat } from 'lucide-react';

const PitmasterChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'model', text: "Welcome to Agadir Smoke & Ember. I am the Pitmaster. How may I guide your palate this evening?", timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = await chatWithPitmaster(messages, input);

    const aiMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'model',
      text: responseText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-40 bg-amber-700 hover:bg-amber-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all duration-300 hover:scale-110 ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Interface */}
      <div className={`fixed bottom-8 right-4 md:right-8 z-50 w-[90vw] md:w-96 bg-smoke-900 border border-amber-900/50 rounded-lg shadow-2xl flex flex-col transition-all duration-500 origin-bottom-right overflow-hidden ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-12 pointer-events-none'}`} style={{ maxHeight: '600px', height: '80vh' }}>
        
        {/* Header */}
        <div className="bg-amber-950/50 p-4 border-b border-amber-900/30 flex justify-between items-center backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-900/50 rounded-full">
              <ChefHat className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h3 className="font-display text-ember-100 font-bold text-sm">The Pitmaster</h3>
              <p className="text-[10px] text-amber-500 uppercase tracking-wider">AI Concierge</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20 custom-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed font-serif ${
                msg.role === 'user' 
                  ? 'bg-amber-900/40 text-ember-50 border border-amber-800/30 rounded-tr-none' 
                  : 'bg-neutral-900 text-neutral-300 border border-neutral-800 rounded-tl-none shadow-lg'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-lg rounded-tl-none">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-amber-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-smoke-950 border-t border-neutral-800">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about pairings..."
              className="w-full bg-neutral-900/50 text-white border border-neutral-800 rounded-full py-3 pl-4 pr-12 focus:outline-none focus:border-amber-700 focus:ring-1 focus:ring-amber-700/50 transition-all font-sans text-sm placeholder:text-neutral-600"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-amber-700 hover:bg-amber-600 rounded-full text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PitmasterChat;