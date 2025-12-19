
import React, { useState, useEffect, useMemo } from 'react';
import { Exercise } from '../types';
import { generateExercises } from '../services/geminiService';
import { COMMON_VERBS } from '../constants';

const ExerciseZone: React.FC = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  const fetchNewExercises = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateExercises(COMMON_VERBS);
      if (data && data.length > 0) {
        setExercises(data);
        setCurrentIndex(0);
        setScore(0);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        setError("No hay suficientes verbos para generar la práctica.");
      }
    } catch (err) {
      console.error(err);
      setError("Error al preparar la práctica local.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNewExercises();
  }, []);

  const handleAnswerSelect = (option: string) => {
    if (showFeedback) return;
    setSelectedAnswer(option);
    setShowFeedback(true);
    
    const isCorrect = option.toLowerCase().trim() === exercises[currentIndex].answer.toLowerCase().trim();
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setExercises([]); // Finaliza la ronda
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-8 animate-pulse">
        <div className="relative">
          <div className="w-20 h-20 border-8 border-indigo-100 rounded-full"></div>
          <div className="w-20 h-20 border-8 border-indigo-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
          <div className="absolute inset-0 flex items-center justify-center font-black text-indigo-600 italic">B2</div>
        </div>
        <div className="text-center">
          <p className="text-gray-800 font-black text-xl">Marta Sanz está seleccionando tus retos...</p>
          <p className="text-gray-400 text-sm mt-2">Sin necesidad de conexión a la nube</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-24 px-6">
        <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 max-w-md mx-auto">
          <div className="text-5xl mb-4">⚠️</div>
          <p className="text-red-800 font-bold mb-6">{error}</p>
          <button 
            onClick={fetchNewExercises}
            className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="text-center py-12 px-4 animate-fade-in">
        <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-[3rem] p-12 max-w-lg mx-auto shadow-2xl border border-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>
          <div className="text-7xl mb-6">🏆</div>
          <h3 className="text-4xl font-black text-indigo-900 mb-2">¡Objetivo Cumplido!</h3>
          <p className="text-gray-500 mb-8 text-lg font-medium">Has repasado los contrastes más importantes.</p>
          
          <div className="flex justify-between items-center mb-10 bg-white p-6 rounded-[2rem] shadow-sm border border-indigo-50">
             <div className="text-left">
               <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Tu Resultado</p>
               <p className="text-3xl font-black text-indigo-600">{score} <span className="text-indigo-200 text-xl">/ 10</span></p>
             </div>
             <div className="text-right">
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Calificación</p>
                <p className={`text-xl font-black ${score >= 8 ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {score >= 9 ? '🥇 Excelente' : score >= 7 ? '🥈 Muy Bien' : '🥉 ¡A seguir!'}
                </p>
             </div>
          </div>

          <button 
            onClick={fetchNewExercises}
            className="w-full bg-indigo-600 text-white font-black py-5 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl hover:-translate-y-1 active:scale-95"
          >
            OTRA SESIÓN DE PRÁCTICA
          </button>
        </div>
      </div>
    );
  }

  const current = exercises[currentIndex];

  return (
    <div className="space-y-8 max-w-2xl mx-auto pb-10">
      <div className="flex justify-between items-end px-4">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Sesión Local B2</span>
          <h4 className="text-gray-400 font-bold text-sm">Desafío {currentIndex + 1} de {exercises.length}</h4>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl border border-indigo-100 shadow-sm">
          <span className="text-xs font-black text-indigo-700">PUNTUACIÓN: {score}</span>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-50 relative overflow-hidden transition-all duration-500">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100">
           <div 
             className="h-full bg-indigo-600 transition-all duration-700" 
             style={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
           ></div>
        </div>

        <div className="py-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed text-center">
            {current.sentence.split('___').map((part, i) => (
              <React.Fragment key={i}>
                {part}
                {i === 0 && (
                  <span className={`mx-3 px-6 py-2 rounded-2xl border-b-8 inline-block min-w-[100px] text-center transition-all transform ${
                    showFeedback 
                      ? selectedAnswer === current.answer 
                        ? 'border-emerald-500 text-emerald-600 bg-emerald-50 scale-110' 
                        : 'border-rose-500 text-rose-600 bg-rose-50 scale-110'
                      : 'border-indigo-100 bg-indigo-50/30 text-indigo-400 animate-pulse'
                  }`}>
                    {selectedAnswer?.toUpperCase() || '...'}
                  </span>
                )}
              </React.Fragment>
            ))}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {current.options.map((opt, idx) => (
            <button
              key={`${currentIndex}-${idx}`}
              onClick={() => handleAnswerSelect(opt)}
              disabled={showFeedback}
              className={`py-6 px-4 rounded-[2rem] font-black text-2xl transition-all border-2 ${
                showFeedback 
                  ? opt === current.answer
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-inner'
                    : opt === selectedAnswer
                      ? 'border-rose-500 bg-rose-50 text-rose-700 shadow-inner'
                      : 'border-gray-50 text-gray-200 opacity-30 cursor-default'
                  : 'border-gray-100 hover:border-indigo-400 hover:bg-indigo-50/50 hover:-translate-y-1 hover:shadow-lg text-gray-600 active:scale-95 shadow-sm'
              }`}
            >
              {opt.toUpperCase()}
            </button>
          ))}
        </div>

        {showFeedback && (
          <div className={`mt-10 p-8 rounded-[2.5rem] animate-fade-in border-2 ${selectedAnswer === current.answer ? 'bg-emerald-50/80 border-emerald-100' : 'bg-rose-50/80 border-rose-100'}`}>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center text-xl shadow-lg ${selectedAnswer === current.answer ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                {selectedAnswer === current.answer ? '✓' : '✗'}
              </div>
              <div className="flex-1">
                <p className={`font-black text-xl mb-1 ${selectedAnswer === current.answer ? 'text-emerald-800' : 'text-rose-800'}`}>
                  {selectedAnswer === current.answer ? '¡Perfecto!' : `Ups, era "${current.answer.toUpperCase()}"`}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed italic font-medium">
                  {current.explanation}
                </p>
              </div>
            </div>
            <button 
              onClick={handleNext}
              className="mt-8 w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-3 group"
            >
              CONTINUAR
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseZone;
