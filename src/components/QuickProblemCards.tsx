import React, { useState } from 'react';
import {
  Sprout,
  Bug,
  Droplets,
  CloudRain,
  Wheat,
  TrendingUp,
  Volume2,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { PROBLEM_CATEGORIES } from '../data/categories';
import { ProblemCategory, SupportedLanguage } from '../types';

interface QuickProblemCardsProps {
  currentLanguage: SupportedLanguage;
  onAskQuestion: (question: string) => void;
}

export const QuickProblemCards: React.FC<QuickProblemCardsProps> = ({
  currentLanguage,
  onAskQuestion,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory>(
    PROBLEM_CATEGORIES[0]
  );
  const [activeQuestion, setActiveQuestion] = useState<string>('');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sprout':
        return <Sprout className="w-6 h-6 text-emerald-600" />;
      case 'Bug':
        return <Bug className="w-6 h-6 text-amber-600" />;
      case 'Droplets':
        return <Droplets className="w-6 h-6 text-blue-600" />;
      case 'CloudRain':
        return <CloudRain className="w-6 h-6 text-sky-600" />;
      case 'Wheat':
        return <Wheat className="w-6 h-6 text-orange-600" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-teal-600" />;
      default:
        return <Sprout className="w-6 h-6 text-emerald-600" />;
    }
  };

  const handleCardClick = (category: ProblemCategory) => {
    setSelectedCategory(category);
    // Highlight the first question by default
    const q =
      currentLanguage === 'en'
        ? category.suggestedQuestions[0].en
        : currentLanguage === 'hinglish'
        ? category.suggestedQuestions[0].hinglish
        : category.suggestedQuestions[0].hi;
    setActiveQuestion(q);
  };

  return (
    <section id="problems" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <span>🌾 Kheti Ki Aam Pareshaniyan</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Aap kis vishay par salah chahte hain?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Niche diye gaye cards me se chunhein aur suggested sawal seedhe Kisan Saathi AI se poochein.
          </p>
        </div>

        {/* 6 Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {PROBLEM_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory.id === cat.id;
            return (
              <div
                key={cat.id}
                id={`problem-card-${cat.id}`}
                onClick={() => handleCardClick(cat)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-200 border-2 ${
                  isSelected
                    ? 'bg-white border-emerald-600 shadow-lg shadow-emerald-700/10 ring-4 ring-emerald-50 scale-[1.02]'
                    : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                    {getIcon(cat.iconName)}
                  </div>
                  {isSelected && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Chuna gaya</span>
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-bold text-slate-900">{cat.titleHi}</h3>
                  <p className="text-xs text-slate-500 font-medium">{cat.titleEn}</p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                    {cat.descriptionHi}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                  <span>Sawal Dekhein ({cat.suggestedQuestions.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Category Questions Panel */}
        {selectedCategory && (
          <div className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 shadow-xl max-w-4xl mx-auto animate-in fade-in duration-300">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
                  {getIcon(selectedCategory.iconName)}
                </div>
                <div>
                  <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                    {selectedCategory.titleHi} — Suggested Hindi Questions
                  </h4>
                  <p className="text-xs text-slate-500">
                    Kisi bhi sawal par click karke turant Kisan Saathi AI se baat karein
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              {selectedCategory.suggestedQuestions.map((qObj, index) => {
                const questionText =
                  currentLanguage === 'en'
                    ? qObj.en
                    : currentLanguage === 'hinglish'
                    ? qObj.hinglish
                    : qObj.hi;

                return (
                  <div
                    key={index}
                    id={`suggested-question-${selectedCategory.id}-${index}`}
                    className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-slate-600">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-emerald-900 transition-colors">
                          "{questionText}"
                        </p>
                        {currentLanguage !== 'hi' && (
                          <p className="text-xs text-slate-500 mt-0.5">
                            Hindi: {qObj.hi}
                          </p>
                        )}
                      </div>
                    </div>

                    <button
                      id={`ask-btn-${selectedCategory.id}-${index}`}
                      onClick={() => onAskQuestion(questionText)}
                      className="inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs sm:text-sm shadow-xs transition-all shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>🎙️ Ye Sawal Puchein</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
