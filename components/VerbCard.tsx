
import React from 'react';
import { VerbData } from '../types';

interface VerbCardProps {
  verb: VerbData;
}

const VerbCard: React.FC<VerbCardProps> = ({ verb }) => {
  // Función para obtener el icono y color según la preposición
  const getPrepStyle = (prep: string) => {
    const p = prep.toLowerCase();
    switch (p) {
      case 'a': return { icon: '🎯', bgColor: 'bg-rose-100', textColor: 'text-rose-700', ring: 'ring-rose-200' };
      case 'de': return { icon: '📦', bgColor: 'bg-emerald-100', textColor: 'text-emerald-700', ring: 'ring-emerald-200' };
      case 'en': return { icon: '📍', bgColor: 'bg-sky-100', textColor: 'text-sky-700', ring: 'ring-sky-200' };
      case 'con': return { icon: '🤝', bgColor: 'bg-violet-100', textColor: 'text-violet-700', ring: 'ring-violet-200' };
      case 'por': return { icon: '🔄', bgColor: 'bg-amber-100', textColor: 'text-amber-700', ring: 'ring-amber-200' };
      case 'para': return { icon: '🚀', bgColor: 'bg-blue-100', textColor: 'text-blue-700', ring: 'ring-blue-200' };
      default: return { icon: '📝', bgColor: 'bg-gray-100', textColor: 'text-gray-700', ring: 'ring-gray-200' };
    }
  };

  const style = getPrepStyle(verb.preposition);

  return (
    <div className="animate-slide-up bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-default group overflow-hidden flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className={`${style.bgColor} ${style.textColor} w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-sm ring-4 ${style.ring} ring-opacity-30 group-hover:scale-110 transition-transform duration-500`}>
            {style.icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 transition-colors">
              {verb.spanish} <span className={`${style.textColor} font-black uppercase`}>{verb.preposition}</span>
            </h3>
            <p className="text-sm text-gray-400 italic font-medium">
              it: {verb.italian} {verb.italianPreposition !== 'Ø' && <span className="text-pink-400 font-semibold">{verb.italianPreposition}</span>}
            </p>
          </div>
        </div>
        <span className="bg-gray-50 text-gray-400 text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest border border-gray-100">
          B2
        </span>
      </div>
      
      <div className="space-y-4">
        <div className="bg-gray-50/50 p-4 rounded-2xl border-l-4 border-indigo-400 group-hover:bg-white group-hover:shadow-inner transition-all duration-500">
          <p className="text-gray-800 font-semibold leading-relaxed">"{verb.example}"</p>
          <p className="text-xs text-gray-400 mt-1 italic font-medium">{verb.translation}</p>
        </div>
        
        <div className="flex items-start gap-3 px-1">
          <div className="mt-1 bg-indigo-50 p-1.5 rounded-lg text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-xs text-gray-500 font-medium leading-relaxed italic">
            {verb.note}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerbCard;
