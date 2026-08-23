import React from 'react';
import { Mic, Sparkles, ShieldCheck, Volume2, ArrowDown, Activity } from 'lucide-react';
import { SupportedLanguage } from '../types';

interface HeroSectionProps {
  currentLanguage: SupportedLanguage;
  onStartCall: () => void;
  isCallActive: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentLanguage,
  onStartCall,
  isCallActive,
}) => {
  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-linear-to-b from-emerald-50/60 via-amber-50/20 to-white">
      {/* Subtle Agricultural Background accents */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-10 w-[400px] h-[300px] bg-amber-200/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Trust Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300/60 text-emerald-900 text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Agora Agent Studio Live Voice Engine</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-emerald-800">100% Hindi Voice Support</span>
          </div>

          {/* Main Large Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight sm:leading-tight">
            Har Kisan Ki Awaaz, <br className="hidden sm:inline" />
            <span className="text-emerald-700 underline decoration-amber-400 decoration-wavy decoration-2">
              Kisan Saathi AI
            </span>{' '}
            Ke Saath
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-xl text-slate-700 leading-relaxed font-normal max-w-2xl mx-auto">
            Apni fasal aur kheti ki problem Hindi, English ya Hinglish mein batayein. Kisan Saathi AI aapki baat samajhne aur simple language mein madad karne ke liye bana hai.
          </p>

          {/* Prominent "Baat Karein" Button */}
          <div className="pt-4 flex flex-col items-center justify-center space-y-4">
            <button
              id="hero-baat-karein-btn"
              onClick={onStartCall}
              className={`group relative inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 rounded-2xl text-lg sm:text-xl font-extrabold text-white transition-all shadow-xl active:scale-95 ring-4 ${
                isCallActive
                  ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-900/30 ring-rose-100 hover:ring-rose-200'
                  : 'bg-emerald-700 hover:bg-emerald-800 shadow-emerald-800/30 hover:shadow-2xl hover:shadow-emerald-800/40 ring-emerald-100 hover:ring-emerald-200'
              }`}
            >
              {/* Outer pulsing ring */}
              <span className={`absolute -inset-1 rounded-2xl animate-ping pointer-events-none ${isCallActive ? 'bg-rose-500/30' : 'bg-emerald-500/30'}`} />
              
              <div className="relative flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <span>{isCallActive ? '🔴 Call Kaatein (Disconnect)' : '🎙️ BAAT KAREIN'}</span>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-slate-500 flex items-center space-x-2">
              <span>🌾 Koi typing nahi, bas mic button dabayein aur boliye</span>
            </p>
          </div>

          {/* Quick Value Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 text-left max-w-2xl mx-auto">
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Aasan Hindi Boli</p>
                <p className="text-xs text-slate-500">Gaon ki bhasha me samjhayega</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Turant Jawaab</p>
                <p className="text-xs text-slate-500">Real-time Agora voice agent</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-xl bg-white/90 border border-slate-200/80 shadow-xs">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Kheti Expert Advice</p>
                <p className="text-xs text-slate-500">Fasal rog, beej, sinchai guidance</p>
              </div>
            </div>
          </div>

          {/* Scroll down indicator */}
          <div className="pt-4 flex justify-center">
            <a
              href="#voice-assistant-section"
              className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-emerald-700 transition-colors"
            >
              <span>Niche Voice Assistant Dekhein</span>
              <ArrowDown className="w-3.5 h-3.5 ml-1 animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
