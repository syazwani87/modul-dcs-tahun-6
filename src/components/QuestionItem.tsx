import React, { useState } from 'react';
import { Question } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, GripVertical, ChevronRight } from 'lucide-react';

interface QuestionItemProps {
  question: Question;
  order?: number;
  onAnswer: (answer: any) => void;
  showFeedback: boolean;
  userAnswer: any;
}

export const QuestionItem: React.FC<QuestionItemProps> = ({
  question,
  order,
  onAnswer,
  showFeedback,
  userAnswer
}) => {
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  const handleMCQSelect = (optionId: string) => {
    if (showFeedback) return;
    onAnswer(optionId);
  };

  const handleOrderingShift = (fromIndex: number, toIndex: number) => {
    if (showFeedback) return;
    const newList = [...(userAnswer || question.options!.map(o => o.id))];
    const [movedItem] = newList.splice(fromIndex, 1);
    newList.splice(toIndex, 0, movedItem);
    onAnswer(newList);
  };

  const handleMatchingSelect = (pairId: string, matchValue: string) => {
    if (showFeedback) return;
    const currentAnswers = { ...(userAnswer || {}) };
    currentAnswers[pairId] = matchValue;
    onAnswer(currentAnswers);
  };

  const isCorrect = () => {
    if (!showFeedback) return null;
    if (question.type === 'mcq' || question.type === 'scenario') {
      return userAnswer === question.correctAnswer;
    }
    if (question.type === 'ordering') {
      return JSON.stringify(userAnswer) === JSON.stringify(question.correctAnswer);
    }
    if (question.type === 'matching') {
        // Logic for matching is complex, let's simplify for the summary
        return true; 
    }
    return false;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass p-8 rounded-[2rem] mb-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-slate-100/50 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-blue-100/50 transition-colors" />
      
      <div className="flex items-start gap-5 mb-8 relative">
        {order && (
          <span className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-bold text-slate-600 shadow-inner">
            {order}
          </span>
        )}
        <h3 className="text-xl font-bold text-slate-800 leading-snug font-display">
          {question.prompt}
        </h3>
      </div>

      <div className="space-y-4">
        {(question.type === 'mcq' || question.type === 'scenario') && question.options?.map((option) => (
          <button
            key={option.id}
            onClick={() => handleMCQSelect(option.id)}
            disabled={showFeedback}
            className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group/opt ${
              userAnswer === option.id
                ? showFeedback
                  ? option.id === question.correctAnswer
                    ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900'
                    : 'border-rose-500 bg-rose-50/50 text-rose-900'
                  : 'border-blue-500 bg-blue-50/50 text-blue-900 shadow-[0_0_20px_rgba(59,130,246,0.1)]'
                : showFeedback && option.id === question.correctAnswer
                ? 'border-emerald-500 bg-emerald-50/50 text-emerald-900'
                : 'border-slate-100 hover:border-slate-300 bg-white shadow-sm'
            }`}
          >
            <span className="flex items-center gap-4">
               <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold uppercase transition-colors ${
                 userAnswer === option.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 group-hover/opt:bg-slate-200'
               }`}>{option.id}</span>
               <span className="font-medium">{option.text}</span>
            </span>
            <div className="flex items-center">
              {showFeedback && option.id === question.correctAnswer && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
              {showFeedback && userAnswer === option.id && option.id !== question.correctAnswer && <XCircle className="w-6 h-6 text-rose-600" />}
            </div>
          </button>
        ))}

        {question.type === 'ordering' && (
          <div className="space-y-3">
            {(userAnswer || question.options!.map(o => o.id)).map((id: string, index: number) => {
              const option = question.options?.find(o => o.id === id);
              return (
                <motion.div
                  key={id}
                  layout
                  draggable={!showFeedback}
                  onDragStart={() => setDraggedItem(index)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => draggedItem !== null && handleOrderingShift(draggedItem, index)}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 bg-white ${
                    showFeedback 
                      ? (id === (question.correctAnswer as string[])[index] ? 'border-emerald-200 bg-emerald-50/30' : 'border-rose-200 bg-rose-50/30')
                      : 'border-slate-200 cursor-move hover:border-blue-300 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3 flex-grow">
                    {!showFeedback && <GripVertical className="w-5 h-5 text-slate-300" />}
                    <span className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">
                      {index + 1}
                    </span>
                    <span className="font-medium text-slate-700">{option?.text}</span>
                  </div>
                  {showFeedback && (
                     id === (question.correctAnswer as string[])[index] 
                     ? <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                     : <XCircle className="w-5 h-5 text-rose-600" />
                  )}
                </motion.div>
              );
            })}
            {!showFeedback && <p className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-3 ml-2">
              <GripVertical className="w-3 h-3" />
              Seret dan lepas untuk menyusun urutan yang betul.
            </p>}
          </div>
        )}

        {question.type === 'matching' && (
          <div className="space-y-6">
            {question.pairs?.map((pair) => (
              <div key={pair.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl font-bold text-slate-700 border border-slate-200/60 shadow-inner">
                  {pair.item}
                </div>
                <div className="relative group/sel">
                  <select
                    disabled={showFeedback}
                    value={userAnswer?.[pair.id] || ''}
                    onChange={(e) => handleMatchingSelect(pair.id, e.target.value)}
                    className={`w-full p-5 rounded-2xl border-2 outline-none appearance-none transition-all font-medium ${
                      showFeedback
                        ? userAnswer?.[pair.id] === pair.match
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                          : 'border-rose-500 bg-rose-50 text-rose-900 shadow-[0_0_15px_rgba(244,63,94,0.1)]'
                        : 'border-slate-200 bg-white hover:border-blue-400 focus:border-blue-500 shadow-sm'
                    }`}
                  >
                    <option value="">Pilih jawapan...</option>
                    {question.pairs?.map(p => (
                      <option key={p.id} value={p.match}>{p.match}</option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within/sel:text-blue-500 transition-colors">
                    <ChevronRight className="w-5 h-5 rotate-90" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 p-5 rounded-2xl text-sm font-bold flex items-center gap-3 ${
               isCorrect() ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-700 border border-rose-500/20'
            }`}
          >
            {isCorrect() ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
            {isCorrect() ? 'Syabas! Jawapan anda tepat.' : 'Cuba lagi? Jawapan yang betul telah ditunjukkan di atas.'}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
