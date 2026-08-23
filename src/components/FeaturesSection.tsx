import React from 'react';
import {
  Mic,
  MessageCircle,
  Zap,
  HelpCircle,
  Sprout,
  Users,
  Globe2,
  CheckCircle2,
} from 'lucide-react';
import { SupportedLanguage } from '../types';

interface FeaturesSectionProps {
  currentLanguage: SupportedLanguage;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ currentLanguage }) => {
  const features = [
    {
      title: 'Hindi Voice Conversation',
      subtitle: 'Shuddh aur aasan Hindi aawaz',
      desc: 'Bina kisi typing ke seedhe bolkar kheti ki baatein karein. Agora low-latency voice engine.',
      icon: <Mic className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50',
    },
    {
      title: 'Farmer-Friendly Language',
      subtitle: 'Gaon aur dehat ki bhasha',
      desc: 'Bina kisi kathin technical terms ke saral kisan shabdon me samjhata hai.',
      icon: <MessageCircle className="w-6 h-6 text-amber-600" />,
      bg: 'bg-amber-50',
    },
    {
      title: 'Short & Simple Answers',
      subtitle: 'To-the-point margdarshan',
      desc: 'Lambi lachhedar bhasha ke bajay sidha upaay, dawai ki sahi matra aur samay batata hai.',
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      bg: 'bg-blue-50',
    },
    {
      title: 'Follow-up Questions',
      subtitle: 'Zaroori sawal poochkar jaanch',
      desc: 'Sahi salah dene ke liye fasal ki aayu, mausam aur lakshan ke baare me sawal poochta hai.',
      icon: <HelpCircle className="w-6 h-6 text-purple-600" />,
      bg: 'bg-purple-50',
    },
    {
      title: 'Agriculture Problem Understanding',
      subtitle: 'Fasal rog aur keet nidan',
      desc: 'Kharif, Rabi aur Jayad faslon ki samasyaon, khad aur sinchai ka gehra gyaan.',
      icon: <Sprout className="w-6 h-6 text-emerald-600" />,
      bg: 'bg-emerald-50',
    },
    {
      title: 'Expert Follow-Up & Case Creation',
      subtitle: 'Visheshagya tak mamla pahunchana',
      desc: 'Gambhīr rog ya anokhi samasya aane par case create karke krishi vigyan kendra se jodta hai.',
      icon: <Users className="w-6 h-6 text-rose-600" />,
      bg: 'bg-rose-50',
    },
    {
      title: 'Easy Browser-Based Access',
      subtitle: 'Bina koi app install kiye',
      desc: 'Kisi bhi mobile ya computer browser me turant khulta hai aur direct mic se connect hota hai.',
      icon: <Globe2 className="w-6 h-6 text-teal-600" />,
      bg: 'bg-teal-50',
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <span>✨ Khas Khubiyan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kisan Saathi AI Ki Visheshataayein
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Kisanon ki aawaz sunne aur unhe behtar kheti salah dene ke liye banaya gaya specialized digital saathi.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-2xl ${feat.bg} flex items-center justify-center`}>
                    {feat.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">
                      {feat.title}
                    </h3>
                    <span className="text-xs font-semibold text-emerald-700">
                      {feat.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {feat.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center space-x-1 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified feature</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
