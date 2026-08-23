import React from 'react';
import { Sprout, Heart, Radio } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold text-white tracking-tight">
                Kisan Saathi <span className="text-emerald-500">AI</span>
              </span>
              <p className="text-xs text-slate-400">
                Technology for smarter and more accessible farming.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-xs text-slate-400">
            <a href="#home" className="hover:text-emerald-400 transition-colors">
              Home
            </a>
            <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">
              How It Works
            </a>
            <a href="#problems" className="hover:text-emerald-400 transition-colors">
              Problems
            </a>
            <a href="#features" className="hover:text-emerald-400 transition-colors">
              Features
            </a>
            <a href="#about" className="hover:text-emerald-400 transition-colors">
              About
            </a>
          </div>

          <div className="text-xs text-slate-500 flex items-center space-x-1.5">
            <span>Powered by</span>
            <span className="font-semibold text-emerald-400 flex items-center space-x-1">
              <Radio className="w-3.5 h-3.5" />
              <span>Agora Agent Studio</span>
            </span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-4">
          <p>© {new Date().getFullYear()} Kisan Saathi AI. Dedicated to Indian Farmers.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for rural agriculture empowerment</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
