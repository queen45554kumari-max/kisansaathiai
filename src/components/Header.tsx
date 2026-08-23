import React from 'react';
import { Sprout, PhoneCall, Radio, Settings2, Globe } from 'lucide-react';
import { SupportedLanguage, AgoraConfig } from '../types';

interface HeaderProps {
  currentLanguage: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  onOpenVoice: () => void;
  onOpenConfig: () => void;
  agoraConfig: AgoraConfig | null;
  isCallActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentLanguage,
  onLanguageChange,
  onOpenVoice,
  onOpenConfig,
  agoraConfig,
  isCallActive,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 ring-4 ring-emerald-50">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  Kisan Saathi <span className="text-emerald-600">AI</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Radio className="w-3 h-3 mr-1 text-emerald-600 animate-pulse" />
                  Agora Live
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600">
                Aapki kheti ka digital saathi 🌾
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-700">
            <a
              href="#home"
              className="hover:text-emerald-700 transition-colors py-1 hover:border-b-2 hover:border-emerald-600"
            >
              Home
            </a>
            <a
              href="#how-it-works"
              className="hover:text-emerald-700 transition-colors py-1 hover:border-b-2 hover:border-emerald-600"
            >
              How It Works
            </a>
            <a
              href="#problems"
              className="hover:text-emerald-700 transition-colors py-1 hover:border-b-2 hover:border-emerald-600"
            >
              Problems
            </a>
            <a
              href="#features"
              className="hover:text-emerald-700 transition-colors py-1 hover:border-b-2 hover:border-emerald-600"
            >
              Features
            </a>
            <a
              href="#about"
              className="hover:text-emerald-700 transition-colors py-1 hover:border-b-2 hover:border-emerald-600"
            >
              About
            </a>
          </nav>

          {/* Right Controls: Language Switcher, Agora Status & Call Button */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Language Selector */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
              <button
                id="lang-hi-btn"
                onClick={() => onLanguageChange('hi')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  currentLanguage === 'hi'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="हिन्दी"
              >
                हिन्दी
              </button>
              <button
                id="lang-hinglish-btn"
                onClick={() => onLanguageChange('hinglish')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  currentLanguage === 'hinglish'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Hinglish"
              >
                Hinglish
              </button>
              <button
                id="lang-en-btn"
                onClick={() => onLanguageChange('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  currentLanguage === 'en'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {/* Agora Connection Status / Setup Button */}
            <button
              id="agora-status-btn"
              onClick={onOpenConfig}
              className="flex items-center space-x-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 transition-colors"
              title="Agora Agent Connection Status"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  agoraConfig?.isConfigured ? 'bg-emerald-500' : 'bg-amber-500'
                } animate-pulse`}
              />
              <span className="hidden sm:inline">Agora Agent</span>
              <Settings2 className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Direct Voice Call Header CTA */}
            <button
              id="header-talk-btn"
              onClick={onOpenVoice}
              className={`flex items-center space-x-2 px-3.5 sm:px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-white transition-all shadow-md active:scale-95 ${
                isCallActive
                  ? 'bg-amber-600 hover:bg-amber-700 animate-pulse ring-2 ring-amber-300'
                  : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-700/20'
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              <span>{isCallActive ? 'Active Call' : '🎙️ Baat Karein'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
