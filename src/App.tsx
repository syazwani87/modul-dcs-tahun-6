/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { dcsData } from './data';
import { QuestionItem } from './components/QuestionItem';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, 
  ShieldCheck, 
  BrainCircuit, 
  GraduationCap, 
  ChevronRight, 
  ChevronLeft,
  Home,
  CheckCircle,
  CheckCheck,
  Lightbulb,
  FileText
} from 'lucide-react';

type SectionId = 'HOME' | 'A' | 'B' | 'C' | 'D';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('HOME');
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: any }>({});
  const [showFeedback, setShowFeedback] = useState(false);

  const sections = [
    { id: 'A', title: 'Technology', icon: Laptop, color: 'text-blue-600', stroke: 'stroke-blue-600', bg: 'bg-blue-50', gradient: 'from-blue-50 to-indigo-50', border: 'hover:border-blue-300' },
    { id: 'B', title: 'Digital Citizenship', icon: ShieldCheck, color: 'text-emerald-600', stroke: 'stroke-emerald-600', bg: 'bg-emerald-50', gradient: 'from-emerald-50 to-teal-50', border: 'hover:border-emerald-300' },
    { id: 'C', title: 'Cognitive', icon: BrainCircuit, color: 'text-purple-600', stroke: 'stroke-purple-600', bg: 'bg-purple-50', gradient: 'from-purple-50 to-pink-50', border: 'hover:border-purple-300' },
    { id: 'D', title: 'Mini Ujian', icon: GraduationCap, color: 'text-amber-600', stroke: 'stroke-amber-600', bg: 'bg-amber-50', gradient: 'from-amber-50 to-orange-50', border: 'hover:border-amber-300' },
  ];

  const currentContent = useMemo(() => {
    if (activeSection === 'HOME') return null;
    return dcsData[activeSection as keyof typeof dcsData];
  }, [activeSection]);

  const handleAnswer = (questionId: string, answer: any) => {
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const resetSection = () => {
    setShowFeedback(false);
    setUserAnswers({});
  };

  const calculateScore = () => {
    if (!currentContent) return { score: 0, total: 0 };
    let correct = 0;
    const questions = currentContent.questions;
    questions.forEach(q => {
      const uAns = userAnswers[q.id];
      const cAns = q.correctAnswer;
      
      if (q.type === 'mcq' || q.type === 'scenario') {
        if (uAns === cAns) correct++;
      } else if (q.type === 'ordering') {
        if (JSON.stringify(uAns) === JSON.stringify(cAns)) correct++;
      } else if (q.type === 'matching') {
        const isAllCorrect = q.pairs?.every(p => uAns?.[p.id] === p.match);
        if (isAllCorrect) correct++;
      }
    });
    return { score: correct, total: questions.length };
  };

  const result = calculateScore();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 selection:bg-blue-100 selection:text-blue-900">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-100/40 blur-[120px] rounded-full" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[50%] bg-purple-100/30 blur-[100px] rounded-full" />
        <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-emerald-100/30 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 glass">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setActiveSection('HOME'); resetSection(); }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight leading-tight font-display">DCS Tahun 6</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Digital Competency</span>
            </div>
          </motion.div>
          
          {activeSection !== 'HOME' && (
            <motion.button 
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => { setActiveSection('HOME'); resetSection(); }}
              className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm hover:border-blue-200"
            >
              <Home className="w-4 h-4" />
              <span>Utama</span>
            </motion.button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12 relative">
        <AnimatePresence mode="wait">
          {activeSection === 'HOME' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-20"
            >
              <div className="text-center space-y-6 relative">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-4 border border-blue-100"
                >
                  Modul Interaktif 2026
                </motion.div>
                <h1 className="text-5xl font-black text-slate-900 sm:text-7xl font-display leading-[1.1] tracking-tight">
                  Kuasai Dunia <br />
                  <span className="gradient-text">Kompetensi Digital</span>
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                  Platform pembelajaran interaktif DCS untuk murid Tahun 6. Terokai modul, jawab cabaran, dan bina masa depan digital anda.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sections.map((s, idx) => (
                  <motion.button
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    onClick={() => setActiveSection(s.id as SectionId)}
                    className={`group relative bg-white p-10 rounded-[2.5rem] border border-slate-200 text-left transition-all duration-500 overflow-hidden ${s.border} hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-2`}
                  >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br transition-all duration-500 opacity-0 group-hover:opacity-100 blur-3xl -mr-10 -mt-10 pointer-events-none" />
                    
                    <div className={`${s.bg} w-20 h-20 rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                      <s.icon className={`w-10 h-10 ${s.color}`} strokeWidth={2.5} />
                    </div>
                    
                    <div className="space-y-3 relative z-10">
                       <div className="flex items-center gap-3">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Bahagian {s.id}</span>
                        <div className={`w-12 h-[1px] ${s.bg}`} />
                       </div>
                       <h2 className="text-3xl font-black text-slate-900 font-display leading-tight">{s.title}</h2>
                       <p className="text-slate-500 font-medium leading-relaxed group-hover:text-slate-700 transition-colors">
                        Terokai konsep {s.title} melalui nota padat dan latihan interaktif yang mencabar.
                       </p>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-sm font-black text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
                      <span>Mula Belajar</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>

                    <div className={`absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r ${s.gradient} transition-transform duration-500 translate-y-full group-hover:translate-y-0 opacity-20`} />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="module"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="space-y-12"
            >
              {/* Module Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-slate-200">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] inline-block">
                      Modul Aktif
                    </span>
                    <div className="h-px w-8 bg-slate-200" />
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">
                      Bahagian {activeSection}
                    </span>
                  </div>
                  <h1 className="text-5xl font-black text-slate-900 font-display tracking-tight leading-none uppercase">{currentContent?.title}</h1>
                </div>

                {showFeedback && (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass px-8 py-6 rounded-3xl flex items-center gap-6 shadow-2xl shadow-blue-500/10"
                  >
                    <div className="text-left">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Keputusan</p>
                       <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-blue-600 font-display">{result.score}</span>
                        <span className="text-slate-300 font-bold text-xl">/</span>
                        <span className="text-xl font-bold text-slate-400">{result.total}</span>
                       </div>
                    </div>
                    <div className="w-px h-12 bg-slate-100" />
                    <button 
                      onClick={resetSection}
                      className="w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-all group"
                      title="Ulang Latihan"
                    >
                      <Home className="w-5 h-5 text-slate-500 group-hover:rotate-180 transition-transform duration-500" />
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Notes & Examples Section */}
              {!showFeedback && (currentContent?.notes || currentContent?.examples) && (
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  {currentContent?.notes && (
                    <div className="lg:col-span-3 glass p-10 rounded-[2.5rem] relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 blur-3xl transition-opacity animate-pulse" />
                      
                      <div className="flex items-center gap-4 text-slate-900 font-black mb-8 uppercase tracking-widest text-xs relative">
                        <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                          <FileText className="w-4 h-4" />
                        </div>
                        <span>Nota Padat</span>
                      </div>
                      
                      <ul className="space-y-5 relative">
                        {currentContent.notes.map((note, i) => (
                          <motion.li 
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            key={i} 
                            className="flex gap-4 text-slate-600 leading-relaxed font-medium"
                          >
                            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                            {note}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {currentContent?.examples && (
                    <div className="lg:col-span-2 bg-slate-900 p-10 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between">
                      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-900/40 to-transparent pointer-events-none" />
                      
                      <div className="flex items-center gap-4 text-white/40 font-black mb-8 uppercase tracking-widest text-xs relative">
                        <div className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-amber-400">
                          <Lightbulb className="w-4 h-4" />
                        </div>
                        <span>Contoh</span>
                      </div>
                      
                      <div className="space-y-4 relative">
                        {currentContent.examples.map((ex, i) => (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 + 0.1 * i }}
                            key={i} 
                            className="text-white/80 font-medium italic border-l-2 border-amber-400/50 pl-6 py-2 leading-relaxed"
                          >
                            "{ex}"
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-12 text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] font-display">
                        Learning Hub DCS
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Training Section */}
              <div className="space-y-10 pt-10">
                <div className="flex items-center justify-between px-2">
                  <div className="space-y-1">
                    <h2 className="text-3xl font-black text-slate-900 font-display flex items-center gap-3">
                      Cabaran DCS
                    </h2>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest italic">Uji kefahaman anda sekarang</p>
                  </div>
                  <div className="px-4 py-2 bg-white rounded-2xl border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest shadow-sm">
                    {currentContent?.questions.length} Tugasan
                  </div>
                </div>

                <div className="space-y-8">
                  {currentContent?.questions.map((q, index) => (
                    <QuestionItem
                      key={q.id}
                      question={q}
                      order={index + 1}
                      userAnswer={userAnswers[q.id]}
                      onAnswer={(ans) => handleAnswer(q.id, ans)}
                      showFeedback={showFeedback}
                    />
                  ))}
                </div>

                <AnimatePresence>
                  {!showFeedback && (
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setShowFeedback(true);
                      }}
                      disabled={Object.keys(userAnswers).length < (currentContent?.questions.length || 0)}
                      className={`w-full py-6 rounded-[2rem] text-xl font-black transition-all shadow-2xl relative overflow-hidden group ${
                        Object.keys(userAnswers).length >= (currentContent?.questions.length || 0)
                          ? 'bg-slate-900 text-white hover:bg-black hover:scale-[1.01] active:scale-[0.98]'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-10 transition-opacity" />
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Hantar & Semak Jawapan
                        <CheckCheck className="w-6 h-6" />
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-12 border-t border-slate-200">
                <button
                  onClick={() => { setActiveSection('HOME'); resetSection(); }}
                  className="flex items-center gap-3 font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-[0.2em] text-[10px]"
                >
                  <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center">
                    <ChevronLeft className="w-4 h-4" />
                  </div>
                  Kembali ke Menu
                </button>
                
                {showFeedback && (
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        const currentIndex = sections.findIndex(s => s.id === activeSection);
                        if (currentIndex < sections.length - 1) {
                            setActiveSection(sections[currentIndex + 1].id as SectionId);
                        } else {
                            setActiveSection('HOME');
                        }
                        resetSection();
                    }}
                    className="flex items-center gap-3 bg-white border border-slate-200 text-slate-900 px-10 py-5 rounded-2xl font-black hover:border-blue-300 hover:shadow-xl transition-all uppercase tracking-widest text-xs"
                  >
                    Modul Seterusnya
                    <ChevronRight className="w-5 h-5 text-blue-600" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modern Footer */}
      <footer className="mt-20 border-t border-slate-200 bg-white/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col items-center gap-6">
          <div className="flex items-center gap-3 grayscale opacity-30">
            <GraduationCap className="w-6 h-6" />
            <span className="font-black text-lg font-display uppercase tracking-tighter">DCS 2026</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
            <span>Technology</span>
            <span>Digital Citizenship</span>
            <span>Cognitive</span>
          </div>
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">© 2026 Modul Digital Competency Malaysia • Tahun 6</p>
        </div>
      </footer>
    </div>
  );
}

// Ensure the icon is imported

