export type VoiceState =
  | 'idle'
  | 'connecting'
  | 'connected'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'reconnecting'
  | 'error'
  | 'ended';

export interface AgoraConfig {
  isConfigured: boolean;
  appId: string;
  rawAppId?: string;
  agentId: string;
  channel: string;
  hasCertificate: boolean;
  hasToken: boolean;
  hasCustomerAuth: boolean;
  agentName: string;
  defaultLanguage: string;
}

export interface AgoraTokenResponse {
  token: string;
  appId: string;
  channel: string;
  uid: number;
  mode: string;
  status?: string;
  requiresToken?: boolean;
  message?: string;
}

export type SupportedLanguage = 'hi' | 'en' | 'hinglish';

export interface ProblemCategory {
  id: string;
  titleHi: string;
  titleEn: string;
  iconName: string;
  descriptionHi: string;
  suggestedQuestions: {
    hi: string;
    en: string;
    hinglish: string;
  }[];
  color: string;
}

export interface VoiceMessageLog {
  id: string;
  sender: 'user' | 'agent' | 'system';
  text: string;
  timestamp: Date;
}
