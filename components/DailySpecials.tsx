import React, { useEffect, useState } from 'react';
import { generateDailySpecials } from '../services/geminiService';
import { SpecialItem, LoadingState } from '../types';
import { Sparkles, Loader2 } from 'lucide-react';

const DailySpecials: React.FC = () => {
  const [specials, setSpecials] = useState<SpecialItem[]>([]);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  useEffect(() => {
    const fetchSpecials = async () => {
      setStatus(LoadingState.LOADING);
      const data = await generateDailySpecials();
      setSpecials(data);
      setStatus(LoadingState.SUCCESS);
    };
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchSpecials();
  }, []);

  return (
    <section className="py-24 bg-smoke-900 relative border-y border-neutral-900" id="experience">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-leather.png')] opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span className="text-amber-500 text-sm tracking-widest uppercase font-sans">Curated by AI & Fire</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display text-ember-50 mb-6">Today's Chef Selections</h2>
            <p className="text-neutral-400 font-serif italic">Generated daily based on the finest market ingredients.</p>
        </div>

        {status === LoadingState.LOADING && (
          <div className="flex flex-col items-center justify-center h-64">
             <Loader2 className="w-12 h-12 text-amber-600 animate-spin mb-4" />
             <p className="text-amber-700 font-serif italic animate-pulse">Consulting the Pitmaster...</p>
          </div>
        )}

        {status === LoadingState.SUCCESS && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specials.map((item, index) => (
              <div 
                key={index} 
                className="group relative bg-smoke-950 p-8 border border-neutral-800 hover:border-amber-700/50 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-smoke-900 border border-amber-900/30 rounded-full flex items-center justify-center">
                    <span className="font-display text-amber-500 text-lg font-bold">{index + 1}</span>
                </div>
                <h3 className="text-2xl font-display text-ember-100 mt-4 mb-3 text-center group-hover:text-amber-500 transition-colors">
                    {item.dishName}
                </h3>
                <div className="w-12 h-[1px] bg-amber-800/50 mx-auto mb-4"></div>
                <p className="text-neutral-400 text-center font-serif leading-relaxed mb-6 text-sm">
                    {item.description}
                </p>
                <div className="bg-neutral-900/50 p-4 rounded border border-neutral-800">
                    <p className="text-xs text-amber-600 uppercase tracking-widest text-center mb-1">Perfect Pairing</p>
                    <p className="text-neutral-300 text-center font-display text-sm">{item.pairingSuggestion}</p>
                </div>
                <div className="mt-6 text-center">
                    <span className="text-xl font-sans text-ember-400 font-light">${item.price}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default DailySpecials;