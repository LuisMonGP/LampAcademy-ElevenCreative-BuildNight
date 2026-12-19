import type { VoicePreference } from '../../types/domain';

export interface SpeakResult {
  mode: 'audio' | 'speech-synthesis' | 'text';
  message?: string;
}

export interface VoiceService {
  speak: (text: string, preference: VoicePreference) => Promise<SpeakResult>;
  stop: () => void;
}

let activeAudio: HTMLAudioElement | null = null;

function stopPlayback(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserSynthesis(text: string, preference: VoicePreference): SpeakResult {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { mode: 'text', message: 'Síntesis de voz no disponible; mostrando texto.' };
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'es-ES';
  utterance.rate = preference.speed;
  utterance.pitch = preference.tone === 'Enérgico' ? 1.1 : preference.tone === 'Sereno' ? 0.92 : 1.0;
  window.speechSynthesis.speak(utterance);
  return { mode: 'speech-synthesis' };
}

/**
 * Calls the Vite dev middleware proxy (/api/tts) so ELEVENLABS_API_KEY
 * never enters the browser bundle. Degrades gracefully to text mode if unconfigured.
 */
async function speakWithElevenLabsProxy(text: string, preference: VoicePreference): Promise<SpeakResult> {
  try {
    const response = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        tone: preference.tone,
        speed: preference.speed,
      }),
    });

    if (!response.ok) {
      return {
        mode: 'text',
        message: 'ELEVENLABS_API_KEY no configurada en el entorno; usando modo texto.',
      };
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.playbackRate = preference.speed;
    activeAudio = audio;
    audio.addEventListener('ended', () => {
      URL.revokeObjectURL(url);
      if (activeAudio === audio) activeAudio = null;
    });
    await audio.play();
    return { mode: 'audio' };
  } catch {
    return {
      mode: 'text',
      message: 'No se pudo conectar al proxy de voz; usando modo texto.',
    };
  }
}

export const voiceService: VoiceService = {
  async speak(text, preference) {
    stopPlayback();

    if (preference.provider === 'ElevenLabs') {
      return speakWithElevenLabsProxy(text, preference);
    }

    if (preference.provider === 'Edge') {
      return speakWithBrowserSynthesis(text, preference);
    }

    // OpenAI adapter placeholder: gracefully falls back to text until configured.
    return {
      mode: 'text',
      message: 'Proveedor OpenAI en modo vista previa de texto.',
    };
  },
  stop: stopPlayback,
};
