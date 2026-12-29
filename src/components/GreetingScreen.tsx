import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Globe,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/content';
import { getLanguageMeta } from '../data/languages';
import { getStrings } from '../data/uiStrings';
import { LanguageCode } from '../types';
import { pickNextWishIndex } from '../utils/calculations';

interface GreetingScreenProps {
  language: LanguageCode;
  onEnterDashboard: () => void;
  onChangeLanguage: () => void;
}

type SpeechStatus = 'idle' | 'playing' | 'paused';

const STAR_POSITIONS = [
  { top: '12%', left: '14%', delay: '0s' },
  { top: '18%', left: '82%', delay: '1.2s' },
  { top: '28%', left: '26%', delay: '2.4s' },
  { top: '22%', left: '68%', delay: '0.7s' },
  { top: '42%', left: '10%', delay: '1.9s' },
  { top: '38%', left: '88%', delay: '3.1s' },
  { top: '65%', left: '18%', delay: '0.4s' },
  { top: '70%', left: '80%', delay: '2.1s' },
];

export function GreetingScreen({
  language,
  onEnterDashboard,
  onChangeLanguage,
}: GreetingScreenProps) {
  const langMeta = getLanguageMeta(language);
  const strings = getStrings(language);
  const [wishIndex, setWishIndex] = useState(0);
  const [speechStatus, setSpeechStatus] = useState<SpeechStatus>('idle');
  const [voiceFallback, setVoiceFallback] = useState(false);
  const [speechUnsupported, setSpeechUnsupported] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentWish = langMeta.wishes[wishIndex] || langMeta.wishes[0];

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setSpeechStatus('idle');
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const findBestVoice = (voices: SpeechSynthesisVoice[]) => {
    for (const locale of langMeta.speechLocales) {
      const exact = voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase());
      if (exact) return { voice: exact, exactMatch: locale === langMeta.speechLocales[0] || vPrefixMatch(locale, langMeta.speechLocales[0]) };
      const prefix = locale.split('-')[0].toLowerCase();
      const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (partial) return { voice: partial, exactMatch: prefix === langMeta.speechLocales[0].split('-')[0].toLowerCase() };
    }
    return { voice: voices[0] || null, exactMatch: false };
  };

  const vPrefixMatch = (a: string, b: string) =>
    a.split('-')[0].toLowerCase() === b.split('-')[0].toLowerCase();

  const playWish = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechUnsupported(true);
      return;
    }
    setSpeechUnsupported(false);
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const { voice, exactMatch } = findBestVoice(voices);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = langMeta.speechLocales[0];
      }
      setVoiceFallback(!exactMatch);
    } else {
      utterance.lang = langMeta.speechLocales[0];
      setVoiceFallback(true);
    }

    utterance.rate = 0.94;
    utterance.pitch = 1;
    utterance.onstart = () => setSpeechStatus('playing');
    utterance.onpause = () => setSpeechStatus('paused');
    utterance.onresume = () => setSpeechStatus('playing');
    utterance.onend = () => setSpeechStatus('idle');
    utterance.onerror = () => setSpeechStatus('idle');

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && speechStatus === 'playing') {
      window.speechSynthesis.pause();
      setSpeechStatus('paused');
    }
  };

  const handleResume = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && speechStatus === 'paused') {
      window.speechSynthesis.resume();
      setSpeechStatus('playing');
    }
  };

  const handleNextWish = () => {
    stopSpeech();
    setVoiceFallback(false);
    setWishIndex((prev) => pickNextWishIndex(prev, langMeta.wishes.length));
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-[#070B18] text-[#F4F1EA] overflow-hidden">
      {/* Background image with measured contrast scrim */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={HERO_BANNER_IMAGE}
          alt="Calm alpine horizon beneath the 2027 night sky"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B18]/80 via-[#070B18]/65 to-[#070B18]" />
        {STAR_POSITIONS.map((star, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className="animate-star-drift absolute w-1 h-1 rounded-full bg-[#E8D0A0]"
          />
        ))}
      </div>

      {/* Top Bar */}
      <header className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-10 py-5">
        <span className="font-display text-lg font-bold tracking-tight text-[#F4F1EA] whitespace-nowrap">
          {strings.appName}
        </span>
        <button
          type="button"
          onClick={() => {
            stopSpeech();
            onChangeLanguage();
          }}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-[#E8D0A0] transition-colors whitespace-nowrap shrink-0"
        >
          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{langMeta.nativeName}</span>
        </button>
      </header>

      {/* Main Greeting Stage */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-8 sm:py-12">
        <div className="w-full max-w-3xl text-center animate-gentle-rise">
          <div className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#D4AF6A] mb-3 tabular-nums">
            2027
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-balance text-[#F4F1EA] mb-4">
            {langMeta.greetingHeadline}
          </h1>
          <p className="max-w-xl mx-auto text-base sm:text-lg text-[#C7D0E4] leading-relaxed mb-10">
            {langMeta.greetingSubtitle}
          </p>

          {/* Wish Card */}
          <section
            aria-label={strings.wishLabel}
            className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF6A]/30 bg-[#0D1428]/85 backdrop-blur-md p-6 sm:p-9 shadow-2xl mb-8"
          >
            <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#D4AF6A] mb-4 tabular-nums">
              <span>{strings.wishLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {wishIndex + 1} / {langMeta.wishes.length}
              </span>
            </div>

            <blockquote className="font-display text-xl sm:text-2xl leading-relaxed text-[#F4F1EA] mb-7 min-h-[84px] flex items-center justify-center">
              “{currentWish}”
            </blockquote>

            {/* Audio Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {speechStatus === 'idle' && (
                <button
                  type="button"
                  onClick={() => playWish(`${langMeta.greetingHeadline} ${currentWish}`)}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#D4AF6A] text-[#070B18] hover:bg-[#E8D0A0] transition-colors whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{strings.playAudio}</span>
                </button>
              )}

              {speechStatus === 'playing' && (
                <button
                  type="button"
                  onClick={handlePause}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#D4AF6A] text-[#070B18] hover:bg-[#E8D0A0] transition-colors whitespace-nowrap"
                >
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>{strings.pauseAudio}</span>
                </button>
              )}

              {speechStatus === 'paused' && (
                <button
                  type="button"
                  onClick={handleResume}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-[#D4AF6A] text-[#070B18] hover:bg-[#E8D0A0] transition-colors whitespace-nowrap"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>{strings.resumeAudio}</span>
                </button>
              )}

              <button
                type="button"
                onClick={stopSpeech}
                disabled={speechStatus === 'idle'}
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium border border-white/15 bg-white/5 text-[#F4F1EA] hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
              >
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{strings.stopAudio}</span>
              </button>

              <button
                type="button"
                onClick={() => playWish(`${langMeta.greetingHeadline} ${currentWish}`)}
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-lg text-sm font-medium border border-white/15 bg-white/5 text-[#F4F1EA] hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{strings.replayAudio}</span>
              </button>

              <button
                type="button"
                onClick={handleNextWish}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 text-[#E8D0A0] hover:bg-[#D4AF6A]/20 transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>{strings.nextWish}</span>
              </button>
            </div>

            {voiceFallback && !speechUnsupported && (
              <p className="mt-4 text-xs text-[#E8D0A0]/90">
                {strings.voiceFallbackNotice}
              </p>
            )}
            {speechUnsupported && (
              <p className="mt-4 text-xs text-amber-300">
                {strings.voiceUnsupportedNotice}
              </p>
            )}
          </section>

          <button
            type="button"
            onClick={() => {
              stopSpeech();
              onEnterDashboard();
            }}
            className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-8 py-3 rounded-xl text-base font-semibold bg-[#D4AF6A] text-[#070B18] hover:bg-[#E8D0A0] transition-colors shadow-xl shadow-[#D4AF6A]/15 whitespace-nowrap"
          >
            <span>{strings.enterDashboard}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </main>

      <footer className="relative z-10 text-center px-4 py-5 text-xs text-[#8E99B3]">
        {strings.appName} · {strings.tagline} · {strings.common.localOnlyBadge}
      </footer>
    </div>
  );
}
