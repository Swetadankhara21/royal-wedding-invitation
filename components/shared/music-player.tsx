'use client';

import { motion } from 'framer-motion';
import { Music2, Pause, Play, Volume2, VolumeOff } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

type Track = {
  title: string;
  src: string;
};

type MusicPlayerProps = {
  tracks: Record<string, Track>;
  activeTrackId: string;
  activeSectionLabel: string;
  autoStartToken?: number;
};

const STORAGE_KEYS = {
  enabled: 'royal-wedding-music-enabled',
  muted: 'royal-wedding-music-muted',
};

const TARGET_VOLUME = 0.62;
const FADE_MS = 700;

async function fadeVolume(
  audio: HTMLAudioElement,
  from: number,
  to: number,
  durationMs: number,
  tokenRef: { current: number },
  token: number,
) {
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

export function MusicPlayer({ tracks, activeTrackId, activeSectionLabel, autoStartToken = 0 }: MusicPlayerProps) {
  const reducedMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [nowPlaying, setNowPlaying] = useState(tracks[activeTrackId]?.title ?? '');
  const audioMapRef = useRef<Record<string, HTMLAudioElement>>({});
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackIdRef = useRef(activeTrackId);
  const transitionTokenRef = useRef(0);
  const mountedRef = useRef(false);
  const playingRef = useRef(false);
  const mutedRef = useRef(false);
  const enabledRef = useRef(false);
  const userPausedRef = useRef(false);

  const orderedTracks = useMemo(() => Object.entries(tracks), [tracks]);

  useEffect(() => {
    activeTrackIdRef.current = activeTrackId;
  }, [activeTrackId]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    mutedRef.current = window.localStorage.getItem(STORAGE_KEYS.muted) === 'true';
    enabledRef.current = window.localStorage.getItem(STORAGE_KEYS.enabled) !== 'false';
    userPausedRef.current = false;
    setIsMuted(mutedRef.current);
  }, []);

  useEffect(() => {
    const audioMap: Record<string, HTMLAudioElement> = {};

    orderedTracks.forEach(([trackId, track]) => {
      const audio = new Audio(track.src);
      audio.preload = 'auto';
      audio.loop = true;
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
        audio.removeAttribute('src');
        audio.load();
      });
    };
  }, [orderedTracks]);

  const playTrack = async (trackId: string, forceRestart = false) => {
    const nextAudio = audioMapRef.current[trackId];
    const track = tracks[trackId];
    if (!nextAudio || !track) {
      return;
    }

    const token = transitionTokenRef.current + 1;
    transitionTokenRef.current = token;

    const currentAudio = activeAudioRef.current;

    if (currentAudio && currentAudio !== nextAudio && !currentAudio.paused) {
      const currentStart = currentAudio.volume || TARGET_VOLUME;
      await fadeVolume(currentAudio, currentStart, 0, FADE_MS, transitionTokenRef, token);
      if (transitionTokenRef.current !== token) {
        return;
      }
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } else if (currentAudio && currentAudio !== nextAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    activeAudioRef.current = nextAudio;
    setNowPlaying(track.title);

    if (forceRestart || nextAudio.paused) {
      try {
        nextAudio.pause();
        nextAudio.currentTime = 0;
        nextAudio.volume = 0;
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
        enabledRef.current = true;
        userPausedRef.current = false;
        setIsPlaying(true);
        window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
      } catch {
        playingRef.current = false;
        setIsPlaying(false);
      }
      return;
    }

    nextAudio.volume = mutedRef.current ? 0 : TARGET_VOLUME;
    playingRef.current = true;
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!audioReady || !tracks[activeTrackId]) {
      return;
    }

    setNowPlaying(tracks[activeTrackId].title);

    const shouldAutoStart = enabledRef.current && !userPausedRef.current;
    if (!shouldAutoStart) {
      const current = activeAudioRef.current;
      if (current && current !== audioMapRef.current[activeTrackId]) {
        current.pause();
        current.currentTime = 0;
        activeAudioRef.current = audioMapRef.current[activeTrackId] ?? null;
      }
      return;
    }

    void playTrack(activeTrackId, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTrackId, audioReady]);

  useEffect(() => {
    if (!audioReady || autoStartToken <= 0 || userPausedRef.current) {
      return;
    }

    enabledRef.current = true;
    window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
    void playTrack(activeTrackIdRef.current, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartToken, audioReady]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      transitionTokenRef.current += 1;
      Object.values(audioMapRef.current).forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
    };
  }, []);

  useEffect(() => {
    if (!mountedRef.current) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEYS.enabled, String(isPlaying || enabledRef.current));
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    if (!mountedRef.current) {
      return;
    }
    window.localStorage.setItem(STORAGE_KEYS.muted, String(isMuted));
    mutedRef.current = isMuted;
    const currentAudio = activeAudioRef.current;
    if (currentAudio && isPlaying) {
      currentAudio.volume = isMuted ? 0 : TARGET_VOLUME;
    }
  }, [isMuted, isPlaying]);

  const handlePlayPause = async () => {
    if (isPlaying) {
      const audio = activeAudioRef.current ?? audioMapRef.current[activeTrackId];
      if (audio) {
        const token = transitionTokenRef.current + 1;
        transitionTokenRef.current = token;
        await fadeVolume(audio, audio.volume || TARGET_VOLUME, 0, FADE_MS, transitionTokenRef, token);
        if (transitionTokenRef.current === token) {
          audio.pause();
        }
      }
      playingRef.current = false;
      enabledRef.current = false;
      userPausedRef.current = true;
      setIsPlaying(false);
      window.localStorage.setItem(STORAGE_KEYS.enabled, 'false');
      return;
    }

    userPausedRef.current = false;
    enabledRef.current = true;
    window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
    await playTrack(activeTrackId, true);
  };

  const toggleMute = () => {
    setIsMuted((current) => !current);
  };

  const currentTitle = tracks[activeTrackId]?.title ?? nowPlaying;
  const bars = [10, 15, 8, 13];

  return (
    <motion.div
      className="fixed bottom-24 right-3 z-50 w-[11.75rem] max-w-[calc(100vw-1.5rem)] sm:w-[14rem] lg:bottom-4 lg:right-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="glass-panel shadow-royal rounded-[1.2rem] border border-gold/20 px-3 py-2.5 backdrop-blur-xl sm:rounded-[1.35rem] sm:px-3.5 sm:py-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold sm:h-9 sm:w-9">
            <Music2 className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[0.55rem] uppercase tracking-[0.02em] text-ink-light/50">હમણાં વાગે છે</p>
            <p className="truncate text-[0.78rem] font-semibold leading-5 text-ink-light">{currentTitle}</p>
            <p className="truncate text-[0.55rem] uppercase tracking-[0.02em] text-ink-light/50">{activeSectionLabel}</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-end gap-1">
            {bars.map((height, index) => (
              <motion.span
                key={index}
                className="w-0.5 rounded-full bg-gold sm:w-1"
                animate={
                  reducedMotion
                    ? { height, opacity: isPlaying ? 1 : 0.35 }
                    : isPlaying
                      ? {
                          height: [height, height + 8, height + 3, height + 10],
                          opacity: [0.5, 1, 0.7, 1],
                        }
                      : { height, opacity: 0.35 }
                }
                transition={reducedMotion ? { duration: 0 } : { duration: 1.1 + index * 0.1, repeat: Infinity, ease: 'easeInOut' }}
                style={{ height }}
              />
            ))}
          </div>
          <div className="text-[0.55rem] uppercase tracking-[0.02em] text-ink-light/50">
            {isMuted ? 'મ્યૂટ' : isPlaying ? 'ચાલુ' : 'થોભેલું'}
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              void handlePlayPause();
            }}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold/15 px-2.5 py-2 text-[0.62rem] font-medium uppercase tracking-[0.02em] text-ink-light transition hover:bg-gold/25"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? 'થોભાવો' : 'ચલાવો'}</span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-maroon/15 bg-maroon/5 text-ink-light transition hover:bg-maroon/10"
            aria-label={isMuted ? 'સંગીત ચાલુ કરો' : 'સંગીત મ્યૂટ કરો'}
          >
            {isMuted ? <VolumeOff className="h-3.5 w-3.5 text-gold" /> : <Volume2 className="h-3.5 w-3.5 text-gold" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
