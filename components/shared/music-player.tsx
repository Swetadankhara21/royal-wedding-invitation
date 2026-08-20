'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type Track = {
  title: string;
  src: string;
};

type MusicPlayerProps = {
  tracks: Record<string, Track>;
  activeTrackId: string;
  autoStartToken?: number;
};

const STORAGE_KEYS = {
  enabled: 'royal-wedding-music-enabled',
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

/**
 * Headless background-music controller — deliberately renders no UI. It loads one
 * track per section, autoplays once the loading screen's "Tap to begin with music"
 * gesture fires (autoStartToken), and cross-fades to the right track as the active
 * section changes while the visitor scrolls. There's no pause/mute control by
 * design (the visible "Now Playing" widget was removed) — music simply plays.
 */
export function MusicPlayer({ tracks, activeTrackId, autoStartToken = 0 }: MusicPlayerProps) {
  const [audioReady, setAudioReady] = useState(false);
  const audioMapRef = useRef<Record<string, HTMLAudioElement>>({});
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackIdRef = useRef(activeTrackId);
  const transitionTokenRef = useRef(0);
  const enabledRef = useRef(false);

  const orderedTracks = useMemo(() => Object.entries(tracks), [tracks]);

  useEffect(() => {
    activeTrackIdRef.current = activeTrackId;
  }, [activeTrackId]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    enabledRef.current = window.localStorage.getItem(STORAGE_KEYS.enabled) !== 'false';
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

    if (forceRestart || nextAudio.paused) {
      try {
        nextAudio.pause();
        nextAudio.currentTime = 0;
        nextAudio.volume = 0;
        await nextAudio.play();
        if (transitionTokenRef.current !== token) {
          return;
        }

        await fadeVolume(nextAudio, 0, TARGET_VOLUME, FADE_MS, transitionTokenRef, token);
        enabledRef.current = true;
        window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
      } catch {
        // Autoplay blocked, or the track failed to load — nothing to surface since
        // there's no visible player UI; the site just stays silent.
      }
      return;
    }

    nextAudio.volume = TARGET_VOLUME;
  };

  useEffect(() => {
    if (!audioReady || !tracks[activeTrackId] || !enabledRef.current) {
      return;
    }

    void playTrack(activeTrackId, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTrackId, audioReady]);

  useEffect(() => {
    if (!audioReady || autoStartToken <= 0) {
      return;
    }

    enabledRef.current = true;
    window.localStorage.setItem(STORAGE_KEYS.enabled, 'true');
    void playTrack(activeTrackIdRef.current, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartToken, audioReady]);

  useEffect(() => {
    return () => {
      transitionTokenRef.current += 1;
      Object.values(audioMapRef.current).forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
    };
  }, []);

  return null;
}
