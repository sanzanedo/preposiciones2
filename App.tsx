
import React, { useState, useMemo } from 'react';
import Layout from './components/Layout';
import VerbCard from './components/VerbCard';
import ExerciseZone from './components/ExerciseZone';
import { TabType, VerbData } from './types';
import { COMMON_VERBS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('learn');
  const [selectedPrep, setSelectedPrep] = useState<string>('A');

  const prepositions = ['A', 'DE', 'EN', 'CON', 'POR', 'PARA'];

  const filteredVerbs = useMemo(() => {
    return COMMON_VERBS.filter(v => v.preposition.toUpperCase() === selectedPrep);
  }, [selectedPrep]);

  const getPrepTheme = (prep: string) => {
    switch (prep) {
      case 'A': return { color: 'rose', icon: '🎯' };
      case 'DE': return { color: 'emerald', icon: '📦' };
      case 'EN': return { color: 'sky', icon: '📍' };
      case 'CON': return { color: 'violet', icon: '🤝' };
      case 'POR': return { color: 'amber', icon: '🔄' };
      case 'PARA': return { color: 'blue', icon: '🚀' };
      default: return { color: 'gray', icon: '📝' };
    }
  };

  const theme = getPrepTheme(selectedPrep);

  const renderContent = () => {
    switch (activeTab) {
      case 'learn':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white border border-gray-100 p-2 rounded-2xl shadow-sm flex overflow-x-auto no-scrollbar gap-1">
              {prepositions.map(p => (
                <button
                  key={p}
                  onClick={() => setSelectedPrep(p)}
                  className={`flex-1 min-w-[70px] py-3 rounded-xl font-bold text-sm transition-all ${
                    selectedPrep === p 
                      ? `bg-indigo-600 text-white shadow-md scale-105` 
                      : 'text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <div className="relative">
              <div className={`absolute inset-0 bg-${theme.color}-50 rounded-3xl -z-10 opacity-50`}></div>
              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center gap-4 border-b border-gray-100 pb-6">
                  <span className="text-4xl">{theme.icon}</span>
                  <div>
                    <h2 className="text-2xl font-black text-gray-800">Sección: {selectedPrep}</h2>
                    <p className="text-gray-500 italic">Verbos que rigen la preposición {selectedPrep}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredVerbs.map(verb => (
                    <VerbCard key={verb.id} verb={verb} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'practice':
        return <ExerciseZone />;
      case 'stats':
        return (
          <div className="max-w-md mx-auto text-center py-12">
            <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">📊</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Tu Progreso B2</h2>
            <p className="text-gray-500 mb-10">Sigue practicando para eliminar las interferencias del italiano.</p>
            
            <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
              {prepositions.map(p => (
                <div key={p} className="flex items-center gap-4">
                  <span className="w-12 font-bold text-gray-400">{p}</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${Math.random() * 80 + 20}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
