import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Radio,
  Key,
  Server,
  Code,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { AgoraConfig } from '../types';

interface AgoraConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AgoraConfig | null;
  onRefreshConfig: () => void;
}

export const AgoraConfigModal: React.FC<AgoraConfigModalProps> = ({
  isOpen,
  onClose,
  config,
  onRefreshConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'status' | 'env' | 'architecture'>('status');
  const [testingEndpoint, setTestingEndpoint] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [customTokenInput, setCustomTokenInput] = useState('');
  const [isSavingToken, setIsSavingToken] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  if (!isOpen) return null;

  const testServerToken = async () => {
    setTestingEndpoint(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/agora/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelName: config?.channel || 'kisan-saathi-live',
          role: 'publisher',
          userToken: customTokenInput.trim() || undefined
        })
      });
      const data = await res.json();
      setTestResult(data);
    } catch (e: any) {
      setTestResult({ error: e.message });
    } finally {
      setTestingEndpoint(false);
    }
  };

  const saveTokenRuntime = async () => {
    if (!customTokenInput.trim()) return;
    setIsSavingToken(true);
    setSaveSuccessMsg('');
    try {
      const res = await fetch('/api/agora/config/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: customTokenInput.trim(),
          channel: config?.channel || 'kisan-saathi-live'
        })
      });
      const data = await res.json();
      if (typeof window !== 'undefined') {
        localStorage.setItem('agora_saved_token', customTokenInput.trim());
      }
      setSaveSuccessMsg('Agora Token applied successfully!');
      onRefreshConfig();
      testServerToken();
    } catch (err: any) {
      setSaveSuccessMsg(`Error: ${err.message}`);
    } finally {
      setIsSavingToken(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl text-slate-200">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Agora Agent Studio Connection</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Kisan Saathi AI
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Connection diagnostics, token generation & environment overview
              </p>
            </div>
          </div>

          <button
            id="close-agora-modal-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6">
          <button
            onClick={() => setActiveTab('status')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'status'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Connection Status
          </button>
          <button
            onClick={() => setActiveTab('env')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'env'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Required Environment Variables
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-colors ${
              activeTab === 'architecture'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Security Architecture
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm flex-1">
          {activeTab === 'status' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-300">Configuration State:</span>
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                      config?.isConfigured
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {config?.isConfigured ? '✓ Configured with App ID' : 'Interactive Sandbox Mode'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60">
                    <p className="text-slate-400">Agora App ID:</p>
                    <p className="font-mono text-slate-200 mt-0.5">
                      {config?.appId || 'Pending .env injection'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60">
                    <p className="text-slate-400">Agora Channel:</p>
                    <p className="font-mono text-emerald-300 mt-0.5">
                      {config?.channel || 'kisan-saathi-live'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60">
                    <p className="text-slate-400">Agora Agent ID:</p>
                    <p className="font-mono text-slate-200 mt-0.5">
                      {config?.agentId || 'Kisan Saathi AI'}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-700/60">
                    <p className="text-slate-400">App Certificate (Server):</p>
                    <p className="font-mono text-slate-200 mt-0.5">
                      {config?.hasCertificate ? '✓ Configured securely' : 'Optional / Not set'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Token & Authentication Status */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-xs flex items-center space-x-1.5">
                      <Key className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Agora RTC Token / Certificate Authentication</span>
                    </h4>
                    <p className="text-xs text-slate-400">
                      Modern Agora projects require an RTC Token to join channel `{config?.channel || 'kisan-saathi-live'}`.
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <label className="text-xs text-slate-300 font-semibold block">
                    Agora RTC Token (Optional / Quick Connect):
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={customTokenInput}
                      onChange={(e) => setCustomTokenInput(e.target.value)}
                      placeholder="Paste temporary Agora RTC Token here..."
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-hidden focus:border-emerald-500"
                    />
                    <button
                      onClick={saveTokenRuntime}
                      disabled={isSavingToken || !customTokenInput.trim()}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-xs font-bold text-white transition-colors"
                    >
                      {isSavingToken ? 'Saving...' : 'Apply Token'}
                    </button>
                  </div>
                  {saveSuccessMsg && (
                    <p className="text-xs text-emerald-400 font-medium">{saveSuccessMsg}</p>
                  )}
                </div>
              </div>

              {/* Server token tester */}
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-xs">Test Server Token Endpoint (`/api/agora/token`)</h4>
                    <p className="text-xs text-slate-400">Checks backend token generation without exposing secrets</p>
                  </div>
                  <button
                    onClick={testServerToken}
                    disabled={testingEndpoint}
                    className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-xs font-bold text-white flex items-center space-x-1.5 transition-colors disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${testingEndpoint ? 'animate-spin' : ''}`} />
                    <span>Test Ping</span>
                  </button>
                </div>

                {testResult && (
                  <pre className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-emerald-300 overflow-x-auto border border-slate-800 max-h-40">
                    {JSON.stringify(testResult, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          )}

          {activeTab === 'env' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                You can provide these environment variables in your deployment environment or secrets panel whenever you are ready:
              </p>

              <div className="space-y-2 text-xs">
                {[
                  {
                    name: 'AGORA_APP_ID',
                    desc: 'Your Agora Project App ID from Agora Console',
                    required: true,
                  },
                  {
                    name: 'AGORA_APP_CERTIFICATE',
                    desc: 'Agora App Certificate (keeps token generation secure on server)',
                    required: false,
                  },
                  {
                    name: 'AGORA_AGENT_ID',
                    desc: 'Your Agora Agent Studio Agent ID for Kisan Saathi AI',
                    required: true,
                  },
                  {
                    name: 'AGORA_TOKEN',
                    desc: 'Static Agora RTC token (optional if certificate is used)',
                    required: false,
                  },
                  {
                    name: 'AGORA_CHANNEL',
                    desc: 'Channel/Room name (defaults to "kisan-saathi-live")',
                    required: false,
                  },
                  {
                    name: 'AGORA_CUSTOMER_ID',
                    desc: 'Agora REST API Customer ID (if orchestrating Agent Studio via REST)',
                    required: false,
                  },
                  {
                    name: 'AGORA_CUSTOMER_SECRET',
                    desc: 'Agora REST API Customer Secret (never exposed to frontend)',
                    required: false,
                  },
                ].map((env, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-start justify-between"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-emerald-400">{env.name}</span>
                        {env.required && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-900/60 text-rose-300 border border-rose-700 font-semibold">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-slate-400 mt-1">{env.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-200 flex items-start space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-emerald-300 text-sm">Security & Privacy Guardrails</p>
                  <p className="mt-1">
                    No secret tokens, certificates, or customer credentials are ever embedded in client JavaScript.
                    All token generation is handled by the Express backend (`server.ts`) via `agora-token`.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2">
                <h4 className="font-bold text-white">Files & Components Involved:</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-400 font-mono">
                  <li><code>/server.ts</code> — Secure token builder & configuration API</li>
                  <li><code>/src/services/AgoraVoiceService.ts</code> — Agora Web SDK (v4) client connector, mic tracks, audio indicator</li>
                  <li><code>/src/components/VoiceAssistantSection.tsx</code> — Voice UI, speaking/listening states, animations</li>
                  <li><code>/.env.example</code> — Environment variables template</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <button
            onClick={onRefreshConfig}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reload Status</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-bold text-white transition-colors"
          >
            Theek Hai (Close)
          </button>
        </div>
      </div>
    </div>
  );
};
