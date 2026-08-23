import React from 'react';
import { Mic, BrainCircuit, CheckCircle, ArrowRight } from 'lucide-react';
import { SupportedLanguage } from '../types';

interface HowItWorksProps {
  currentLanguage: SupportedLanguage;
  onStartCall: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ currentLanguage, onStartCall }) => {
  const steps = [
    {
      number: '01',
      title: 'Boliye',
      desc: 'Apni farming problem Hindi mein bataiye.',
      icon: <Mic className="w-8 h-8 text-emerald-600" />,
      tag: 'Step 1: Voice Input',
      bgGradient: 'from-emerald-50 to-white',
      borderColor: 'border-emerald-200',
    },
    {
      number: '02',
      title: 'Kisan Saathi Sunega',
      desc: 'AI aapki baat samjhega aur zaroori sawal puchega.',
      icon: <BrainCircuit className="w-8 h-8 text-amber-600" />,
      tag: 'Step 2: Understanding',
      bgGradient: 'from-amber-50 to-white',
      borderColor: 'border-amber-200',
    },
    {
      number: '03',
      title: 'Madad Payiye',
      desc: 'Simple language mein useful guidance payiye.',
      icon: <CheckCircle className="w-8 h-8 text-blue-600" />,
      tag: 'Step 3: Clear Solution',
      bgGradient: 'from-blue-50 to-white',
      borderColor: 'border-blue-200',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <span>🌾 3 Simple Steps</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kisan Saathi AI Kaise Kaam Karta Hai?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Bina kisi technical jhanjhat ke sirf 3 aasan steps me apni fasal ki samasya hal karein.
          </p>
        </div>

        {/* 3 Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-3xl bg-linear-to-b ${step.bgGradient} border-2 ${step.borderColor} shadow-lg shadow-slate-100 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-slate-100 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-black text-slate-300 font-mono">
                    {step.number}
                  </span>
                </div>

                <span className="inline-block px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider mb-2">
                  {step.tag}
                </span>

                <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                  {step.title}
                </h3>

                <p className="text-slate-700 text-base leading-relaxed">
                  "{step.desc}"
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200/60 flex items-center text-xs font-bold text-slate-500">
                <span>Direct Voice Support</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-12 text-center">
          <button
            id="how-it-works-start-btn"
            onClick={onStartCall}
            className="inline-flex items-center space-x-2 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-extrabold text-base shadow-lg shadow-emerald-700/20 transition-all"
          >
            <span>🎙️ Abhi Baat Shuru Karein</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
