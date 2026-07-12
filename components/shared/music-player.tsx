'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeOff } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cn } from '@/utils/class-name';

type Track = {
  title: string;
  src: string;
};

type MusicPlayerProps = {
  tracks: Record<string, Track>;
  activeTrackId: string;
  activeSectionLabel: string;
};

const STORAGE_KEYS = {
  enabled: 'royal-wedding-music-enabled',
  muted: 'royal-wedding-music-muted',
};

const TARGET_VOLUME = 0.65;
const FADE_MS = 1500;

type AmbientSynth = {
  context: AudioContext;
  master: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
};

async function fadeVolume(audio: HTMLAudioElement, from: number, to: number, durationMs: number, tokenRef: { current: number }, token: number) {
  return new Promise<void>((resolve) => {
    const startedAt = performance.now();

    const tick = (now: number) => {
      if (tokenRef.current !== token) {
        resolve();
        return;
      }

      const progress = Math.min(1, (now - startedAt) / durationMs);
      audio.volume = from + (to - from) * progress;

      if (progress < 1) {
        requestAnimationFrame(tick);
        return;
      }

      resolve();
    };

    requestAnimationFrame(tick);
  });
}

async function fadeGain(gain: GainNode, from: number, to: number, durationMs: number) {
  return new Promise<void>((resolve) => {
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / durationMs);
      gain.gain.value = from + (to - from) * progress;

      if (progress < 1) {
        requestAnimationFrame(tick);
        return;
      }

      resolve();
    };

    requestAnimationFrame(tick);
  });
}

function createAmbientSynth(): AmbientSynth | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const AudioContextClass = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextClass) {
    return null;
  }

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);

  const oscillators = [196, 247, 294].map((frequency, index) => {
    const oscillator = context.createOscillator();
    oscillator.type = index === 1 ? 'triangle' : 'sine';
    oscillator.frequency.value = frequency;
    const voiceGain = context.createGain();
    voiceGain.gain.value = index === 1 ? 0.06 : 0.045;
    oscillator.connect(voiceGain).connect(master);
    oscillator.start();
    return oscillator;
  });

  const lfo = context.createOscillator();
  lfo.type = 'sine';
  lfo.frequency.value = 0.12;
  const lfoGain = context.createGain();
  lfoGain.gain.value = 0.028;
  lfo.connect(lfoGain).connect(master.gain);
  lfo.start();

  return { context, master, oscillators, lfo };
}

export function MusicPlayer({ tracks, activeTrackId, activeSectionLabel }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [nowPlaying, setNowPlaying] = useState(tracks[activeTrackId]?.title ?? '');
  const audioMapRef = useRef<Record<string, HTMLAudioElement>>({});
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientSynth | null>(null);
  const transitionTokenRef = useRef(0);
  const mountedRef = useRef(false);
  const playingRef = useRef(false);
  const mutedRef = useRef(false);
  const enabledRef = useRef(false);
  const userPausedRef = useRef(false);

  const orderedTracks = useMemo(() => Object.entries(tracks), [tracks]);

  const stopSynth = async () => {
    const synth = synthRef.current;
    if (!synth) {
      return;
    }

    await fadeGain(synth.master, synth.master.gain.value, 0, 280);
    synth.oscillators.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Already stopped.
      }
    });

    try {
      synth.lfo.stop();
    } catch {
      // Already stopped.
    }

    await synth.context.close().catch(() => undefined);
    synthRef.current = null;
  };

  const startSynth = async () => {
    if (!synthRef.current) {
      const synth = createAmbientSynth();
      if (!synth) {
        throw new Error('Web Audio API unavailable');
      }
      synthRef.current = synth;
    }

    const synth = synthRef.current;
    if (!synth) {
      throw new Error('Unable to create ambient synth');
    }

    if (synth.context.state === 'suspended') {
      await synth.context.resume().catch(() => undefined);
    }

    await fadeGain(synth.master, synth.master.gain.value, mutedRef.current ? 0 : 0.06, 480);
    playingRef.current = true;
    enabledRef.current = true;
    setIsPlaying(true);
    setInteracted(true);
    setNowPlaying('Ambient Wedding Score');
  };

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    mutedRef.current = window.localStorage.getItem(STORAGE_KEYS.muted) === 'true';
    enabledRef.current = window.localStorage.getItem(STORAGE_KEYS.enabled) === 'true';
    userPausedRef.current = false;
    setIsMuted(mutedRef.current);
    setIsPlaying(enabledRef.current);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const markInteraction = () => {
      setInteracted(true);
    };

    window.addEventListener('pointerdown', markInteraction, { passive: true });
    window.addEventListener('touchstart', markInteraction, { passive: true });
    window.addEventListener('keydown', markInteraction);
    window.addEventListener('wheel', markInteraction, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', markInteraction);
      window.removeEventListener('touchstart', markInteraction);
      window.removeEventListener('keydown', markInteraction);
      window.removeEventListener('wheel', markInteraction);
    };
  }, []);

  useEffect(() => {
    const audioMap: Record<string, HTMLAudioElement> = {};

    orderedTracks.forEach(([trackId, track]) => {
      const audio = new Audio(track.src);
      audio.preload = 'auto';
      audio.crossOrigin = 'anonymous';
      audio.setAttribute('playsinline', 'true');
      audio.volume = 0;
      audio.load();
      audioMap[trackId] = audio;
    });

    audioMapRef.current = audioMap;
    setAudioReady(true);

    return () => {
      Object.values(audioMap).forEach((audio) => {
        audio.pause();
        audio.src = '';
      });
    };
  }, [orderedTracks]);

  useEffect(() => {
    if (!audioReady || !tracks[activeTrackId]) {
      return;
    }

    setNowPlaying(tracks[activeTrackId].title);

    const currentAudio = activeAudioRef.current;
    const nextAudio = audioMapRef.current[activeTrackId];

    if (!nextAudio) {
      return;
    }

    const shouldAutoStart = enabledRef.current || (interacted && !userPausedRef.current) || playingRef.current;

    if (currentAudio === nextAudio) {
      if (shouldAutoStart && nextAudio.paused) {
        void startAudio();
      }
      return;
    }

    const token = transitionTokenRef.current + 1;
    transitionTokenRef.current = token;

    const switchTrack = async () => {
      if (currentAudio && !currentAudio.paused) {
        const currentStart = currentAudio.volume || TARGET_VOLUME;
        await fadeVolume(currentAudio, currentStart, 0, FADE_MS, transitionTokenRef, token);
        if (transitionTokenRef.current !== token) {
          return;
        }
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } else if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }

      activeAudioRef.current = nextAudio;
      nextAudio.pause();
      nextAudio.currentTime = 0;
      nextAudio.volume = 0;

      if (!shouldAutoStart) {
        return;
      }

      try {
        await stopSynth();
        await nextAudio.play();
        if (transitionTokenRef.current !== token) {
          return;
        }

        const target = mutedRef.current ? 0 : TARGET_VOLUME;
        await fadeVolume(nextAudio, 0, target, FADE_MS, transitionTokenRef, token);
        if (transitionTokenRef.current !== token) {
          return;
        }

        playingRef.current = true;
        setIsPlaying(true);
        userPausedRef.current = false;
      } catch {
        try {
          await startSynth();
        } catch {
          playingRef.current = false;
          setIsPlaying(false);
        }
      }
    };

    void switchTrack();
  }, [activeTrackId, audioReady, interacted, tracks]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      transitionTokenRef.current += 1;
      Object.values(audioMapRef.current).forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
      void stopSynth();
    };
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEYS.enabled, String(isPlaying));
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!mountedRef.current) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEYS.muted, String(isMuted));
    mutedRef.current = isMuted;
    const currentAudio = activeAudioRef.current;
    if (currentAudio) {
      currentAudio.volume = isMuted || !isPlaying ? 0 : TARGET_VOLUME;
    }
  }, [isMuted, isPlaying]);

  const ensureCurrentAudio = () => {
    const audio = audioMapRef.current[activeTrackId];
    if (!audio) {
      return null;
    }
    activeAudioRef.current = audio;
    setNowPlaying(tracks[activeTrackId]?.title ?? '');
    return audio;
  };

  const startAudio = async () => {
    await stopSynth();
    const audio = ensureCurrentAudio();
    if (!audio) {
      return;
    }

    const token = transitionTokenRef.current + 1;
    transitionTokenRef.current = token;

    try {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = 0;
      await audio.play();
      if (transitionTokenRef.current !== token) {
        return;
      }

      await fadeVolume(audio, 0, mutedRef.current ? 0 : TARGET_VOLUME, FADE_MS, transitionTokenRef, token);
      if (transitionTokenRef.current !== token) {
        return;
      }

      playingRef.current = true;
      enabledRef.current = true;
      setIsPlaying(true);
      setInteracted(true);
      setNowPlaying(tracks[activeTrackId]?.title ?? nowPlaying);
    } catch {
      try {
        await startSynth();
      } catch {
        playingRef.current = false;
        setIsPlaying(false);
      }
    }
  };

  const pauseAudio = async () => {
    await stopSynth();
    const audio = activeAudioRef.current;
    if (!audio) {
      setIsPlaying(false);
      playingRef.current = false;
      return;
    }

    const token = transitionTokenRef.current + 1;
    transitionTokenRef.current = token;
    const currentVolume = audio.volume || TARGET_VOLUME;
    await fadeVolume(audio, currentVolume, 0, FADE_MS, transitionTokenRef, token);
    if (transitionTokenRef.current !== token) {
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    playingRef.current = false;
    userPausedRef.current = true;
    setIsPlaying(false);
  };

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pauseAudio();
      return;
    }

    window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
    enabledRef.current = true;
    userPausedRef.current = false;
    await startAudio();
  };

  const toggleMute = () => {
    setIsMuted((current) => !current);
  };

  const currentTitle = tracks[activeTrackId]?.title ?? nowPlaying;

  return (
    <>
      <motion.div
      className="fixed bottom-24 right-3 z-50 w-[15rem] max-w-[calc(100vw-1.5rem)] sm:bottom-4 sm:right-4 sm:w-[17rem]"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="glass-panel shadow-royal rounded-[1.5rem] border border-white/10 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/15 text-gold">
              <Music2 className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[0.62rem] uppercase tracking-[0.3em] text-cream/55">Now Playing</p>
              <p className="truncate text-sm font-medium text-cream">{currentTitle}</p>
              <p className="truncate text-[0.65rem] uppercase tracking-[0.2em] text-cream/50">{activeSectionLabel}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-end gap-1">
              {[12, 18, 10, 16, 8].map((height, index) => (
                <motion.span
                  key={index}
                  className="w-1 rounded-full bg-gold"
                  animate={
                    isPlaying
                      ? {
                          height: [height, height + 10, height + 3, height + 14],
                          opacity: [0.5, 1, 0.7, 1],
                        }
                      : { height, opacity: 0.35 }
                  }
                  transition={{ duration: 1.1 + index * 0.1, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ height }}
                />
              ))}
            </div>
            <div className="text-[0.62rem] uppercase tracking-[0.28em] text-cream/50">
              {isMuted ? 'Muted' : isPlaying ? 'Playing' : 'Paused'}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 sm:bottom-4">
        <motion.div
          className={cn(
            'glass-panel shadow-royal flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 backdrop-blur-xl',
            isPlaying ? 'bg-maroon/70' : 'bg-ink/80',
          )}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            type="button"
            onClick={() => {
              void handlePlayPause();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gold/15 px-4 py-3 text-sm font-medium text-cream transition hover:bg-gold/25"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-cream transition hover:bg-white/10"
          >
            {isMuted ? <VolumeOff className="h-4 w-4 text-gold" /> : <Volume2 className="h-4 w-4 text-gold" />}
            <span className="hidden sm:inline">{isMuted ? 'Unmute' : 'Mute'}</span>
          </button>
        </motion.div>
      </div>
    </>
  );
}
