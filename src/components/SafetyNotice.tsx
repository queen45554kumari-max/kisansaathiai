import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

export const SafetyNotice: React.FC = () => {
  return (
    <section className="py-8 bg-amber-50/70 border-y border-amber-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-amber-100/60 border border-amber-300 flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex-1 text-slate-800">
            <p className="text-sm sm:text-base font-bold text-amber-950 flex items-center space-x-2">
              <span>Zaroori Suchna (Safety Notice)</span>
            </p>
            <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
              <strong>Important:</strong> Kisan Saathi AI general agricultural guidance provide karta hai. Bahut serious crop, pesticide, financial ya legal decisions ke liye local agricultural expert se salah zaroor lein.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
