import React from 'react';
import {
  Mic,
  MicOff,
  PhoneOff,
  Volume2,
  AlertCircle,
  Sparkles,
  Radio,
  RefreshCw,
  HelpCircle,
  VolumeX,
} from 'lucide-react';
import { VoiceState, SupportedLanguage } from '../types';

interface VoiceAssistantSectionProps {
  voiceState: VoiceState;
  statusMessage: string;
  localVolume: number;
  remoteVolume: number;
  isMuted: boolean;
  isMicDenied: boolean;
  errorMessage: string;
  currentLanguage: SupportedLanguage;
  onStartSession: () => void;
  onEndSession: () => void;
  onToggleMute: () => void;
  onRetryPermission: () => void;
  onSelectPrompt: (prompt: string) => void;
}

export const VoiceAssistantSection: React.FC<VoiceAssistantSectionProps> = ({
  voiceState,
  statusMessage,
  localVolume,
  remoteVolume,
  isMuted,
  isMicDenied,
  errorMessage,
  currentLanguage,
  onStartSession,
  onEndSession,
  onToggleMute,
  onRetryPermission,
  onSelectPrompt,
}) => {
  const isCallActive =
    voiceState === 'connected' ||
    voiceState === 'listening' ||
    voiceState === 'processing' ||
    voiceState === 'speaking';

  // Compute status heading and helper text according to specifications
  const getStatusDisplay = () => {
    switch (voiceState) {
      case 'idle':
        return {
          title: '🟢 Ready',
          subtitle: 'Baath karne ke liye button dabayein',
          pill: 'Ready',
          color: 'bg-emerald-500',
        };
      case 'connecting':
        return {
          title: '🔵 Connecting...',
          subtitle: 'Kisan Saathi AI se connect ho raha hai...',
          pill: 'Connecting',
          color: 'bg-blue-500',
        };
      case 'connected':
        return {
          title: '🎙️ Connected',
          subtitle: 'Aap bol sakte hain, Kisan Saathi AI live sun raha hai',
          pill: 'Connected',
          color: 'bg-emerald-500',
        };
      case 'listening':
        return {
          title: '👂 Listening...',
          subtitle: 'Main sun raha hoon...',
          pill: 'Listening',
          color: 'bg-blue-500',
        };
      case 'processing':
        return {
          title: '🧠 Soch raha hoon...',
          subtitle: 'Main aapki baat samajh raha hoon...',
          pill: 'Processing',
          color: 'bg-purple-500',
        };
      case 'speaking':
        return {
          title: '🗣️ Bol raha hoon...',
          subtitle: statusMessage || 'Kisan Saathi AI jawab de raha hai...',
          pill: 'Speaking',
          color: 'bg-amber-500',
        };
      case 'reconnecting':
        return {
          title: 'Reconnecting...',
          subtitle: 'Internet ya Agora connection punah joda ja raha hai',
          pill: 'Reconnecting',
          color: 'bg-amber-500',
        };
      case 'ended':
        return {
          title: '🔴 Disconnected',
          subtitle: 'Conversation khatam ho gayi.',
          pill: 'Disconnected',
          color: 'bg-slate-400',
        };
      case 'error':
        return {
          title: 'Microphone / Connection Issue',
          subtitle:
            errorMessage ||
            'Microphone permission allow kijiye, tabhi aap Kisan Saathi AI se baat kar sakte hain.',
          pill: 'Error',
          color: 'bg-rose-500',
        };
      default:
        return {
          title: '🟢 Ready',
          subtitle: 'Baath karne ke liye button dabayein',
          pill: 'Ready',
          color: 'bg-emerald-500',
        };
    }
  };

  const status = getStatusDisplay();
  const currentVolume = voiceState === 'speaking' ? remoteVolume : localVolume;
  const pulseScale = 1 + Math.min(0.45, (currentVolume / 100) * 0.45);

  return (
    <section
      id="voice-assistant-section"
      className="py-12 sm:py-16 bg-slate-900 text-white relative overflow-hidden"
    >
      {/* Visual Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl transition-all duration-700 ${
            voiceState === 'listening'
              ? 'bg-blue-500'
              : voiceState === 'speaking'
              ? 'bg-amber-500'
              : voiceState === 'processing'
              ? 'bg-purple-500'
              : 'bg-emerald-600'
          }`}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Permission Denied Alert Banner */}
        {isMicDenied && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-950/80 border border-rose-500/50 text-rose-100 flex items-start space-x-3 shadow-lg animate-in fade-in slide-in-from-top duration-300">
            <AlertCircle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-sm">
              <p className="font-bold text-rose-200 text-base">
                Microphone Permission Required
              </p>
              <p className="mt-1 text-rose-300">
                Microphone permission allow kijiye, tabhi aap Kisan Saathi AI se
                baat kar sakte hain.
              </p>
              <p className="mt-2 text-xs text-rose-400">
                Browser ke address bar me lock icon 🔒 par click karein aur
                Microphone ko "Allow" karein.
              </p>
              <button
                id="mic-permission-retry-btn"
                onClick={onRetryPermission}
                className="mt-3 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Permission Retry Karein</span>
              </button>
            </div>
          </div>
        )}

        {/* Central Voice Station Card */}
        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl text-center relative">
          {/* Header info in Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-700/60 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-700/80 flex items-center justify-center text-emerald-200">
                <span className="text-xl">🌾</span>
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center space-x-2">
                  <span>Kisan Saathi AI</span>
                  <span className="text-xs px-2 py-0.5 rounded-md bg-slate-700 text-slate-300 font-medium">
                    Agora Agent Studio
                  </span>
                </h2>
                <p className="text-xs text-emerald-400 font-medium">
                  "Namaste! Main Kisan Saathi AI hoon."
                </p>
              </div>
            </div>

            {/* Live State Badge */}
            <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-700 text-xs font-medium">
              <span className={`w-2.5 h-2.5 rounded-full ${status.color} animate-pulse`} />
              <span className="text-slate-200">{status.pill}</span>
            </div>
          </div>

          {/* Central Voice Visualizer & Main Button */}
          <div className="py-12 sm:py-16 flex flex-col items-center justify-center relative">
            {/* Animated Audio Waves Rings */}
            <div className="relative flex items-center justify-center">
              {/* Outer Ripple 2 */}
              {isCallActive && (
                <div
                  className={`absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 transition-all duration-300 pointer-events-none opacity-40 animate-ping ${
                    voiceState === 'listening'
                      ? 'border-blue-400'
                      : voiceState === 'speaking'
                      ? 'border-amber-400'
                      : voiceState === 'processing'
                      ? 'border-purple-400'
                      : 'border-emerald-400'
                  }`}
                  style={{ transform: `scale(${pulseScale})` }}
                />
              )}

              {/* Outer Ripple 1 */}
              {isCallActive && (
                <div
                  className={`absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border transition-all duration-150 pointer-events-none opacity-60 ${
                    voiceState === 'listening'
                      ? 'border-blue-500 bg-blue-500/10'
                      : voiceState === 'speaking'
                      ? 'border-amber-500 bg-amber-500/10'
                      : voiceState === 'processing'
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-emerald-500 bg-emerald-500/10'
                  }`}
                  style={{ transform: `scale(${1 + (currentVolume / 100) * 0.25})` }}
                />
              )}

              {/* Main Microphone Button */}
              <button
                id="central-voice-mic-btn"
                onClick={isCallActive ? onEndSession : onStartSession}
                className={`relative z-10 w-28 h-28 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center transition-all duration-200 shadow-2xl active:scale-95 focus:outline-hidden ${
                  !isCallActive
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/50 hover:scale-105 ring-8 ring-emerald-500/20 hover:ring-emerald-500/30'
                    : voiceState === 'speaking'
                    ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/50 ring-8 ring-amber-500/20'
                    : voiceState === 'listening'
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/50 ring-8 ring-blue-500/20'
                    : voiceState === 'processing'
                    ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-purple-900/50 ring-8 ring-purple-500/20 animate-pulse'
                    : 'bg-emerald-600 text-white ring-8 ring-emerald-500/20'
                }`}
                title={isCallActive ? 'Call Kaatein (End Conversation)' : 'Start Talking (Baat Shuru Karein)'}
              >
                {!isCallActive ? (
                  <>
                    <Mic className="w-10 h-10 sm:w-12 sm:h-12 mb-1" />
                    <span className="text-xs font-black uppercase tracking-wider text-center leading-tight">
                      🎙️ BAAT KAREIN
                    </span>
                  </>
                ) : (
                  <>
                    {voiceState === 'speaking' ? (
                      <Volume2 className="w-10 h-10 sm:w-12 sm:h-12 mb-1 animate-bounce" />
                    ) : voiceState === 'listening' ? (
                      <Mic className="w-10 h-10 sm:w-12 sm:h-12 mb-1 animate-pulse" />
                    ) : voiceState === 'processing' ? (
                      <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 mb-1 animate-spin" />
                    ) : (
                      <Mic className="w-10 h-10 sm:w-12 sm:h-12 mb-1" />
                    )}
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {voiceState === 'speaking'
                        ? 'Sun rahe hain'
                        : voiceState === 'listening'
                        ? 'Bolte rahein'
                        : voiceState === 'processing'
                        ? 'Soch rahe hain'
                        : 'Live'}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Status Text & Subtitle */}
            <div className="mt-8 space-y-2 max-w-md mx-auto">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {status.title}
              </h3>
              <p className="text-sm text-slate-300 font-medium">
                {status.subtitle}
              </p>
            </div>

            {/* Audio Waveform Bars Simulation */}
            {isCallActive && (
              <div className="flex items-center justify-center space-x-1.5 mt-6 h-8">
                {[40, 70, 90, 60, 100, 80, 50, 95, 75, 45].map((baseHeight, idx) => {
                  const dynamicHeight = Math.max(
                    6,
                    Math.min(32, (baseHeight * (currentVolume + 20)) / 100)
                  );
                  return (
                    <span
                      key={idx}
                      className={`w-1.5 rounded-full transition-all duration-75 ${
                        voiceState === 'speaking'
                          ? 'bg-amber-400'
                          : voiceState === 'listening'
                          ? 'bg-blue-400'
                          : 'bg-emerald-400'
                      }`}
                      style={{ height: `${dynamicHeight}px` }}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Call Controls Bar */}
          {isCallActive && (
            <div className="pt-6 border-t border-slate-700/60 flex flex-wrap items-center justify-center gap-4">
              {/* Mute/Unmute Toggle */}
              <button
                id="voice-mute-toggle-btn"
                onClick={onToggleMute}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  isMuted
                    ? 'bg-amber-950 text-amber-300 border border-amber-500/50 hover:bg-amber-900'
                    : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
                }`}
              >
                {isMuted ? (
                  <>
                    <MicOff className="w-4 h-4 text-amber-400" />
                    <span>Microphone Muted</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-emerald-400" />
                    <span>Mute Karein</span>
                  </>
                )}
              </button>

              {/* End Call Button */}
              <button
                id="voice-end-call-btn"
                onClick={onEndSession}
                className="flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/40 active:scale-95 transition-all"
              >
                <PhoneOff className="w-4 h-4" />
                <span>End Conversation (Call Kaatein)</span>
              </button>
            </div>
          )}

          {/* If Disconnected/Idle, Quick Prompts Helper */}
          {!isCallActive && (
            <div className="pt-6 border-t border-slate-700/60 text-left">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Kuchh Aise Pooch Sakte Hain:</span>
                </span>
                <span className="text-xs text-slate-500">
                  Click to ask instantly
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  '🌱 Gehun ki pattiyan pili ho rahi hain, kya spray karun?',
                  '🐛 Sarson me maaho keede ka ilaj bataiye?',
                  '💧 Dhan me pehli sinchai kab karni chahiye?',
                  '💰 Aaj mandi me gehun ka kya bhav hai?',
                ].map((sample, i) => (
                  <button
                    key={i}
                    id={`quick-sample-prompt-${i}`}
                    onClick={() => onSelectPrompt(sample)}
                    className="text-left text-xs p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-700/60 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-300 transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate mr-2">{sample}</span>
                    <span className="text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      🎙️
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
