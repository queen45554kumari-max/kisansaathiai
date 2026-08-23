import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VoiceAssistantSection } from './components/VoiceAssistantSection';
import { QuickProblemCards } from './components/QuickProblemCards';
import { HowItWorks } from './components/HowItWorks';
import { FeaturesSection } from './components/FeaturesSection';
import { AboutSection } from './components/AboutSection';
import { SafetyNotice } from './components/SafetyNotice';
import { Footer } from './components/Footer';
import { AgoraConfigModal } from './components/AgoraConfigModal';
import { AgoraVoiceService } from './services/AgoraVoiceService';
import { VoiceState, SupportedLanguage, AgoraConfig } from './types';
import { Mic, PhoneCall } from 'lucide-react';

export default function App() {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('hi');
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [statusMessage, setStatusMessage] = useState<string>('Start Talking');
  const [localVolume, setLocalVolume] = useState<number>(0);
  const [remoteVolume, setRemoteVolume] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isMicDenied, setIsMicDenied] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [agoraConfig, setAgoraConfig] = useState<AgoraConfig | null>(null);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState<boolean>(false);

  const voiceServiceRef = useRef<AgoraVoiceService | null>(null);

  // Initialize AgoraVoiceService with callbacks
  useEffect(() => {
    const service = new AgoraVoiceService({
      onStateChange: (state, message) => {
        setVoiceState(state);
        if (message) {
          setStatusMessage(message);
        }
        if (state === 'connected' || state === 'listening' || state === 'speaking') {
          setIsMicDenied(false);
          setErrorMessage('');
        }
      },
      onVolumeChange: (locVol, remVol) => {
        setLocalVolume(locVol);
        setRemoteVolume(remVol);
      },
      onError: (msg, isDenied) => {
        setErrorMessage(msg);
        if (isDenied) {
          setIsMicDenied(true);
        }
      },
    });

    voiceServiceRef.current = service;

    // Load initial server config
    service
      .fetchConfig()
      .then((cfg) => setAgoraConfig(cfg))
      .catch((e) => console.log('Config check:', e));

    return () => {
      service.endSession();
    };
  }, []);

  const refreshConfig = () => {
    if (voiceServiceRef.current) {
      voiceServiceRef.current
        .fetchConfig()
        .then((cfg) => setAgoraConfig(cfg))
        .catch((e) => console.log('Config refresh:', e));
    }
  };

  const handleStartCall = () => {
    // Scroll smoothly to voice section
    const el = document.getElementById('voice-assistant-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }

    if (voiceServiceRef.current) {
      voiceServiceRef.current.startSession();
    }
  };

  const handleEndCall = () => {
    if (voiceServiceRef.current) {
      voiceServiceRef.current.endSession();
    }
  };

  const handleToggleMute = async () => {
    if (voiceServiceRef.current) {
      const muted = await voiceServiceRef.current.toggleMute();
      setIsMuted(muted);
    }
  };

  const handleRetryPermission = () => {
    setIsMicDenied(false);
    setErrorMessage('');
    if (voiceServiceRef.current) {
      voiceServiceRef.current.startSession();
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    const el = document.getElementById('voice-assistant-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }

    if (voiceServiceRef.current) {
      voiceServiceRef.current.askSuggestedQuestion(prompt);
    }
  };

  const isCallActive =
    voiceState === 'connected' ||
    voiceState === 'listening' ||
    voiceState === 'processing' ||
    voiceState === 'speaking';

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-emerald-200 selection:text-emerald-900">
      {/* Top Navigation */}
      <Header
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
        onOpenVoice={handleStartCall}
        onOpenConfig={() => setIsConfigModalOpen(true)}
        agoraConfig={agoraConfig}
        isCallActive={isCallActive}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection
          currentLanguage={currentLanguage}
          onStartCall={handleStartCall}
          isCallActive={isCallActive}
        />

        {/* Central Voice Assistant Section */}
        <VoiceAssistantSection
          voiceState={voiceState}
          statusMessage={statusMessage}
          localVolume={localVolume}
          remoteVolume={remoteVolume}
          isMuted={isMuted}
          isMicDenied={isMicDenied}
          errorMessage={errorMessage}
          currentLanguage={currentLanguage}
          onStartSession={handleStartCall}
          onEndSession={handleEndCall}
          onToggleMute={handleToggleMute}
          onRetryPermission={handleRetryPermission}
          onSelectPrompt={handleSelectPrompt}
        />

        {/* Quick Problem Cards */}
        <QuickProblemCards
          currentLanguage={currentLanguage}
          onAskQuestion={handleSelectPrompt}
        />

        {/* How It Works (01 Boliye, 02 Kisan Saathi Sunega, 03 Madad Payiye) */}
        <HowItWorks
          currentLanguage={currentLanguage}
          onStartCall={handleStartCall}
        />

        {/* Features Section */}
        <FeaturesSection currentLanguage={currentLanguage} />

        {/* About Section */}
        <AboutSection />

        {/* Safety Notice */}
        <SafetyNotice />
      </main>

      {/* Footer */}
      <Footer />

      {/* Agora Configuration / Inspector Modal */}
      <AgoraConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        config={agoraConfig}
        onRefreshConfig={refreshConfig}
      />

      {/* Floating Action Button for Mobile / Quick Access */}
      {!isCallActive && (
        <button
          id="floating-baat-karein-btn"
          onClick={handleStartCall}
          className="md:hidden fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold shadow-2xl shadow-emerald-950/40 active:scale-95 transition-all ring-4 ring-emerald-300/40 animate-bounce"
        >
          <Mic className="w-5 h-5" />
          <span>🎙️ Baat Karein</span>
        </button>
      )}
    </div>
  );
}
