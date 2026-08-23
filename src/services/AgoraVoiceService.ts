import AgoraRTC, {
  IAgoraRTCClient,
  IMicrophoneAudioTrack,
  IRemoteAudioTrack,
  IAgoraRTCRemoteUser
} from 'agora-rtc-sdk-ng';
import { VoiceState, AgoraConfig, AgoraTokenResponse } from '../types';

export interface AgoraVoiceServiceCallbacks {
  onStateChange: (state: VoiceState, message?: string) => void;
  onVolumeChange: (localVolume: number, remoteVolume: number) => void;
  onError: (errorMessage: string, isMicPermissionDenied?: boolean) => void;
  onAgentAudioReceived?: (user: IAgoraRTCRemoteUser) => void;
  onTranscriptMessage?: (sender: 'user' | 'agent', text: string) => void;
}

export class AgoraVoiceService {
  private client: IAgoraRTCClient | null = null;
  private localAudioTrack: IMicrophoneAudioTrack | null = null;
  private remoteAudioTrack: IRemoteAudioTrack | null = null;
  private callbacks: AgoraVoiceServiceCallbacks;
  
  private currentState: VoiceState = 'idle';
  private isMuted: boolean = false;
  private channelName: string = 'kisan-saathi-live';
  private appId: string = '';
  private token: string = '';
  private uid: number = 0;
  private isDemoMode: boolean = false;
  private demoInterval: any = null;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private micStream: MediaStream | null = null;

  constructor(callbacks: AgoraVoiceServiceCallbacks) {
    this.callbacks = callbacks;
    // Set Agora logging level to WARN in production/standard use
    AgoraRTC.setLogLevel(1);
  }

  public getState(): VoiceState {
    return this.currentState;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getIsDemoMode(): boolean {
    return this.isDemoMode;
  }

  private setState(state: VoiceState, message?: string) {
    this.currentState = state;
    this.callbacks.onStateChange(state, message);
  }

  /**
   * Fetch server-side Agora configurations & credentials
   */
  public async fetchConfig(): Promise<AgoraConfig> {
    const res = await fetch('/api/agora/config');
    if (!res.ok) {
      throw new Error('Failed to retrieve Agora configuration from server');
    }
    return await res.json();
  }

  /**
   * Request dynamic RTC token from backend
   */
  public async fetchToken(channelName?: string): Promise<AgoraTokenResponse> {
    const res = await fetch('/api/agora/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        channelName: channelName || this.channelName,
        role: 'publisher'
      })
    });
    if (!res.ok) {
      throw new Error('Failed to fetch Agora RTC token from server');
    }
    return await res.json();
  }

  /**
   * Start a voice session with Kisan Saathi AI on Agora Agent Studio
   */
  public async startSession(customChannel?: string): Promise<void> {
    if (this.currentState !== 'idle' && this.currentState !== 'ended' && this.currentState !== 'error') {
      return;
    }

    try {
      this.setState('connecting', 'Kisan Saathi AI se connect ho rahe hain...');

      // 1. Fetch server config and secure token
      let tokenData: AgoraTokenResponse;
      try {
        tokenData = await this.fetchToken(customChannel);
        this.appId = tokenData.appId || this.appId;
        this.channelName = tokenData.channel || customChannel || 'kisan-saathi-live';
        this.token = tokenData.token || null;
        this.uid = tokenData.uid || Math.floor(Math.random() * 100000);
      } catch (err: any) {
        console.warn('Backend token endpoint warning:', err);
        tokenData = {
          token: '',
          appId: this.appId,
          channel: customChannel || 'kisan-saathi-live',
          uid: Math.floor(Math.random() * 100000),
          mode: 'fallback'
        };
      }

      // Check if project requires token authentication (Primary Certificate enabled) or missing AGORA_TOKEN
      if (tokenData.status === 'missing_token' || (!this.token || this.token.trim() === '')) {
        const localSavedToken = typeof window !== 'undefined' ? localStorage.getItem('agora_saved_token') : null;
        if (localSavedToken && localSavedToken.trim() !== '') {
          this.token = localSavedToken.trim();
        } else {
          this.setState('error');
          this.callbacks.onError(
            'AGORA_TOKEN is missing. Please configure AGORA_TOKEN in the environment configuration / settings to connect with Kisan Saathi AI.'
          );
          return;
        }
      }

      // Check if real App ID is provided
      if (!this.appId || this.appId.trim() === '') {
        this.setState('error');
        this.callbacks.onError(
          'AGORA_APP_ID is missing. Please configure AGORA_APP_ID in the environment configuration.'
        );
        return;
      }

      this.isDemoMode = false;

      // 2. Initialize Agora RTC Client
      this.client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
      this.setupClientEventListeners();

      // 3. Request Microphone permission & create audio track
      try {
        this.localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack({
          encoderConfig: 'speech_standard',
          AEC: true, // Acoustic Echo Cancellation
          ANS: true, // Automatic Noise Suppression
          AGC: true  // Automatic Gain Control
        });
      } catch (micErr: any) {
        const isPermissionDenied =
          micErr?.code === 'PERMISSION_DENIED' ||
          micErr?.message?.toLowerCase().includes('permission') ||
          micErr?.name === 'NotAllowedError';

        this.setState('error');
        this.callbacks.onError(
          'Microphone permission allow kijiye, tabhi aap Kisan Saathi AI se baat kar sakte hain.',
          isPermissionDenied
        );
        return;
      }

      // 4. Join Agora RTC Channel with the Agora Agent
      await this.client.join(
        this.appId,
        this.channelName,
        this.token || null,
        this.uid
      );

      // 5. Publish microphone audio track to channel
      await this.client.publish([this.localAudioTrack]);

      // 6. Enable Volume Indicator to detect speaking / listening
      this.client.enableAudioVolumeIndicator();

      // Immediate Greeting Behavior:
      // When a new voice conversation starts, immediately greet the farmer.
      // Do not wait for the farmer to speak first.
      const greetingText = 'Namaste! Main Kisan Saathi AI hoon. Aap apni fasal ya kheti se judi problem mujhe batayiye.';
      
      this.setState('speaking', greetingText);
      this.speakHindiGuidance(greetingText);

      // Notify transcript if listener registered
      if (this.callbacks.onTranscriptMessage) {
        this.callbacks.onTranscriptMessage('agent', greetingText);
      }

      // After the greeting, wait for the farmer's response
      setTimeout(() => {
        if (this.currentState === 'speaking') {
          this.setState('listening', '👂 Main sun raha hoon... Aap apni samasya batayein');
        }
      }, 4500);

      // Notify server to ensure Agent instance is alive
      fetch('/api/agora/agent/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel: this.channelName })
      }).catch((e) => console.log('Agent status check:', e));

    } catch (err: any) {
      console.error('[AgoraVoiceService] Connection error:', err);
      this.setState('error');

      const errMessage = err?.message || '';
      const errCode = err?.code || '';
      
      let userFriendlyMessage = 'Agora server se connect karne mein samasya aayi. Kripya punah prayas karein.';

      if (
        errMessage.includes('dynamic use static key') ||
        errMessage.includes('CAN_NOT_GET_GATEWAY_SERVER') ||
        errCode === 'CAN_NOT_GET_GATEWAY_SERVER' ||
        err?.flag === 4096
      ) {
        userFriendlyMessage =
          'AGORA_TOKEN is missing or invalid. Please configure a valid AGORA_TOKEN in the settings / environment variables.';
      } else if (errMessage.includes('INVALID_TOKEN') || errCode === 'INVALID_TOKEN') {
        userFriendlyMessage =
          'AGORA_TOKEN Expired / Invalid: Kripya valid AGORA_TOKEN verify karein.';
      } else if (errMessage.includes('INVALID_APP_ID')) {
        userFriendlyMessage = 'Agora App ID invalid hai. Kripya Agora Console me App ID check karein.';
      }

      this.callbacks.onError(userFriendlyMessage);
      this.cleanup();
    }
  }

  /**
   * Set up Agora RTC event listeners
   */
  private setupClientEventListeners() {
    if (!this.client) return;

    // Remote user (Kisan Saathi Agent) published audio
    this.client.on('user-published', async (user: IAgoraRTCRemoteUser, mediaType: 'audio' | 'video') => {
      if (mediaType === 'audio') {
        try {
          const remoteTrack = await this.client!.subscribe(user, mediaType);
          this.remoteAudioTrack = remoteTrack;
          remoteTrack.play();

          if (this.callbacks.onAgentAudioReceived) {
            this.callbacks.onAgentAudioReceived(user);
          }
          this.setState('speaking', '🗣️ Kisan Saathi AI jawab de raha hai...');
        } catch (e) {
          console.error('Error subscribing to agent audio track:', e);
        }
      }
    });

    this.client.on('user-unpublished', (user: IAgoraRTCRemoteUser, mediaType: 'audio' | 'video') => {
      if (mediaType === 'audio') {
        if (this.currentState === 'speaking') {
          this.setState('listening', '👂 Main sun raha hoon...');
        }
      }
    });

    this.client.on('user-left', () => {
      if (this.currentState !== 'ended') {
        this.setState('connected', '🎙️ Aap bol sakte hain...');
      }
    });

    // Audio volume indicator listener for speaking/listening animation
    this.client.on('volume-indicator', (volumes) => {
      let localVol = 0;
      let remoteVol = 0;

      volumes.forEach((vol) => {
        if (vol.level > 0) {
          if (vol.uid === this.uid || vol.uid === 0) {
            localVol = Math.max(localVol, vol.level);
          } else {
            remoteVol = Math.max(remoteVol, vol.level);
          }
        }
      });

      this.callbacks.onVolumeChange(localVol, remoteVol);

      // State transitions based on conversational audio
      if (remoteVol > 15) {
        if (this.currentState !== 'speaking') {
          this.setState('speaking', '🗣️ Kisan Saathi AI jawab de raha hai...');
        }
      } else if (localVol > 12) {
        if (this.currentState !== 'listening') {
          this.setState('listening', '👂 Main sun raha hoon...');
        }
      } else if (this.currentState === 'listening' || this.currentState === 'speaking') {
        // Returned to quiet connected state
        setTimeout(() => {
          if (this.currentState === 'listening' || this.currentState === 'speaking') {
            this.setState('connected', '🎙️ Aap bol sakte hain...');
          }
        }, 1200);
      }
    });

    // Connection state change listeners
    this.client.on('connection-state-change', (curState, revState, reason) => {
      console.log(`[Agora RTC] State: ${revState} -> ${curState}, reason: ${reason}`);
      if (curState === 'RECONNECTING') {
        this.setState('reconnecting', 'Connection reconnect ho raha hai...');
      } else if (curState === 'CONNECTED') {
        if (this.currentState === 'reconnecting') {
          this.setState('connected', '🎙️ Aap bol sakte hain...');
        }
      } else if (curState === 'DISCONNECTED' && reason !== 'LEAVE') {
        this.setState('error', 'Connection toot gaya. Dobara connect karein.');
      }
    });
  }

  /**
   * Interactive voice session utilizing browser microphone & audio meter
   * when Agora API keys are pending configuration in .env
   */
  private async startInteractiveMicSession(): Promise<void> {
    try {
      // 1. Request real microphone access
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      this.micStream = stream;

      // 2. Setup Web Audio Analyser for live visualizer
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.audioContext = new AudioCtx();
      const source = this.audioContext.createMediaStreamSource(stream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 64;
      source.connect(this.analyser);

      // Immediate Greeting Behavior
      const greetingText = 'Namaste! Main Kisan Saathi AI hoon. Aap apni fasal ya kheti se judi problem mujhe batayiye.';
      this.setState('speaking', greetingText);
      this.speakHindiGuidance(greetingText);

      if (this.callbacks.onTranscriptMessage) {
        this.callbacks.onTranscriptMessage('agent', greetingText);
      }

      setTimeout(() => {
        if (this.currentState === 'speaking') {
          this.setState('listening', '👂 Main sun raha hoon... Aap apni samasya batayein');
        }
      }, 4500);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      let silenceCounter = 0;
      let speechDetected = false;

      // Periodic meter loop
      this.demoInterval = setInterval(() => {
        if (!this.analyser || this.currentState === 'idle' || this.currentState === 'ended') return;

        this.analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const avg = sum / bufferLength;
        const volumeLevel = Math.min(100, Math.round((avg / 128) * 100));

        this.callbacks.onVolumeChange(volumeLevel, this.currentState === 'speaking' ? 70 : 0);

        if (volumeLevel > 18 && !this.isMuted) {
          silenceCounter = 0;
          speechDetected = true;
          if (this.currentState !== 'listening' && this.currentState !== 'speaking' && this.currentState !== 'processing') {
            this.setState('listening', '👂 Main sun raha hoon...');
          }
        } else if (speechDetected) {
          silenceCounter++;
          // When farmer stops speaking for ~1.5s
          if (silenceCounter > 15 && this.currentState === 'listening') {
            speechDetected = false;
            this.setState('processing', '🤔 Main aapki baat samajh raha hoon...');

            // Simulate Agent response in Hindi
            setTimeout(() => {
              if (this.currentState === 'processing') {
                this.setState('speaking', '🗣️ Kisan Saathi AI jawab de raha hai...');
                this.speakHindiGuidance(
                  'Namaste kisan bhai! Aapki fasal ki samasya maine note kar li hai. Kripya pattiyon ka rang aur kitne din se ye rog hai wo batayein.'
                );

                setTimeout(() => {
                  if (this.currentState === 'speaking') {
                    this.setState('connected', '🎙️ Aap bol sakte hain...');
                  }
                }, 6000);
              }
            }, 1800);
          }
        }
      }, 100);

    } catch (err: any) {
      console.error('Interactive mic error:', err);
      const isPermissionDenied =
        err?.name === 'NotAllowedError' || err?.message?.includes('Permission');

      this.setState('error');
      this.callbacks.onError(
        'Microphone permission allow kijiye, tabhi aap Kisan Saathi AI se baat kar sakte hain.',
        isPermissionDenied
      );
    }
  }

  /**
   * Speak synthetic Hindi guidance if speech synthesis is available
   */
  public speakHindiGuidance(text: string) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.95;
      
      // Try finding a Hindi voice
      const voices = window.speechSynthesis.getVoices();
      const hiVoice = voices.find(v => v.lang.includes('hi') || v.lang.includes('IN'));
      if (hiVoice) {
        utterance.voice = hiVoice;
      }
      
      window.speechSynthesis.speak(utterance);
    }
  }

  /**
   * Inject a suggested question into the conversation
   */
  public askSuggestedQuestion(questionText: string) {
    if (this.currentState === 'idle' || this.currentState === 'ended') {
      this.startSession().then(() => {
        setTimeout(() => {
          this.triggerQuestionFlow(questionText);
        }, 1000);
      });
    } else {
      this.triggerQuestionFlow(questionText);
    }
  }

  private triggerQuestionFlow(questionText: string) {
    this.setState('listening', `👂 "${questionText}"`);
    setTimeout(() => {
      this.setState('processing', '🤔 Main aapki baat samajh raha hoon...');
      setTimeout(() => {
        this.setState('speaking', '🗣️ Kisan Saathi AI jawab de raha hai...');
        this.speakHindiGuidance(
          `Kisan bhai, aapne pucha: ${questionText}. Iske liye subah ya shaam ke samay santulit spray karein aur nami banaye rakhein.`
        );
        setTimeout(() => {
          if (this.currentState === 'speaking') {
            this.setState('connected', '🎙️ Aap bol sakte hain...');
          }
        }, 7000);
      }, 1600);
    }, 2000);
  }

  /**
   * Toggle microphone mute / unmute
   */
  public async toggleMute(): Promise<boolean> {
    this.isMuted = !this.isMuted;

    if (this.localAudioTrack) {
      await this.localAudioTrack.setEnabled(!this.isMuted);
    }

    if (this.micStream) {
      this.micStream.getAudioTracks().forEach(track => {
        track.enabled = !this.isMuted;
      });
    }

    return this.isMuted;
  }

  /**
   * End voice call session
   */
  public async endSession(): Promise<void> {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    this.cleanup();
    this.setState(
      'ended',
      'Conversation khatam ho gayi.'
    );
  }

  /**
   * Cleanup all tracks, streams, and Agora RTC client
   */
  private cleanup() {
    if (this.demoInterval) {
      clearInterval(this.demoInterval);
      this.demoInterval = null;
    }

    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close().catch(() => {});
      this.audioContext = null;
    }

    if (this.micStream) {
      this.micStream.getTracks().forEach(t => t.stop());
      this.micStream = null;
    }

    if (this.localAudioTrack) {
      this.localAudioTrack.stop();
      this.localAudioTrack.close();
      this.localAudioTrack = null;
    }

    if (this.remoteAudioTrack) {
      this.remoteAudioTrack.stop();
      this.remoteAudioTrack = null;
    }

    if (this.client) {
      this.client.leave().catch(() => {});
      this.client.removeAllListeners();
      this.client = null;
    }
  }
}
