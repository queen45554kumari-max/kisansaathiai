import React from 'react';
import { Sprout, Award, Radio, HeartHandshake } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              <span>🌾 Hamara Lakshya (Mission)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Bharat Ke Har Kisan Ko Voice AI Ki Taakat Dena
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              Bharat ke laakhon kisan bhai-behan computer ya apps par lamba type nahi kar sakte. Kisan Saathi AI is fasle ko mitata hai — bas boliye aur apni gaon ki saral bhasha me jawaab payiye.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Yeh platform <strong>Agora Agent Studio</strong> ke ultra-low latency conversational voice architecture par aadharit hai, jisse aawaz bina kisi rukawat ke aamne-saamne baat karne jaisi mehsoos hoti hai.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center space-x-2 text-emerald-800 font-bold text-lg">
                  <Sprout className="w-5 h-5 text-emerald-600" />
                  <span>Kheti Friendly</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Gaon ke zameeni maslo par aadharit
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
                <div className="flex items-center space-x-2 text-amber-800 font-bold text-lg">
                  <Radio className="w-5 h-5 text-amber-600" />
                  <span>Agora Voice</span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Live real-time conversational agent
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center">
                  <HeartHandshake className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Kisan Saathi Digital Sadasya</h3>
                  <p className="text-xs text-emerald-400">Desh ke kisanon ke saath har kadam</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2 text-sm text-slate-300">
                <p className="font-medium text-white">👨‍🌾 "Dhan me rog laga hai, paani du ya spray karu?"</p>
                <p className="text-emerald-300 font-medium">🌾 Kisan Saathi: "Kisan bhai, pehle pattiyon ke dhabbe dekhein. Nami hone par pehle spray karein, agle din sinchai karein."</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800 border border-slate-700 text-xs text-slate-400">
                <p>⚡ High-fidelity speech detection</p>
                <p>🌱 Custom agricultural domain grounding</p>
                <p>🔒 Zero data misuse, farmer privacy guaranteed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
