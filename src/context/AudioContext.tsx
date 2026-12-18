import React, { createContext, useCallback, useContext, useRef, useState } from 'react';

interface AudioContextValue {
  isPlaying: boolean;
  isMuted: boolean;
  isDismissed: boolean;
  pausedForVideo: boolean;
  isReady: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
  registerControls: (controls: {
    play: () => void;
    pause: () => void;
    toggleMute: () => void;
    setVolume: (v: number) => void;
  } | null) => void;
  setPlayerState: (patch: Partial<{
    isPlaying: boolean;
    isMuted: boolean;
    isReady: boolean;
    isLoading: boolean;
    error: string | null;
    pausedForVideo: boolean;
  }>) => void;
  togglePlay: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
  dismissPlayer: () => void;
  restorePlayer: () => void;
  pauseForVideo: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

function readSessionFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export function MediaAudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(() => readSessionFlag('sbcc-music-muted'));
  const [isDismissed, setIsDismissed] = useState(() => readSessionFlag('sbcc-music-dismissed'));
  const [pausedForVideo, setPausedForVideo] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(40);

  const controlsRef = useRef<{
    play: () => void;
    pause: () => void;
    toggleMute: () => void;
    setVolume: (v: number) => void;
  } | null>(null);

  const isPlayingRef = useRef(false);
  isPlayingRef.current = isPlaying;

  const registerControls = useCallback(
    (
      controls: {
        play: () => void;
        pause: () => void;
        toggleMute: () => void;
        setVolume: (v: number) => void;
      } | null
    ) => {
      controlsRef.current = controls;
    },
    []
  );

  const setPlayerState = useCallback(
    (
      patch: Partial<{
        isPlaying: boolean;
        isMuted: boolean;
        isReady: boolean;
        isLoading: boolean;
        error: string | null;
        pausedForVideo: boolean;
      }>
    ) => {
      if (patch.isPlaying !== undefined) setIsPlaying(patch.isPlaying);
      if (patch.isMuted !== undefined) setIsMuted(patch.isMuted);
      if (patch.isReady !== undefined) setIsReady(patch.isReady);
      if (patch.isLoading !== undefined) setIsLoading(patch.isLoading);
      if (patch.error !== undefined) setError(patch.error);
      if (patch.pausedForVideo !== undefined) setPausedForVideo(patch.pausedForVideo);
    },
    []
  );

  const togglePlay = useCallback(() => {
    setPausedForVideo(false);
    setError(null);
    if (isPlayingRef.current) {
      controlsRef.current?.pause();
    } else {
      controlsRef.current?.play();
    }
  }, []);

  const toggleMute = useCallback(() => {
    controlsRef.current?.toggleMute();
    setIsMuted((prev) => {
      const next = !prev;
      try {
        sessionStorage.setItem('sbcc-music-muted', next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(v)));
    setVolumeState(clamped);
    controlsRef.current?.setVolume(clamped);
  }, []);

  const dismissPlayer = useCallback(() => {
    controlsRef.current?.pause();
    setIsDismissed(true);
    try {
      sessionStorage.setItem('sbcc-music-dismissed', '1');
    } catch {
      // ignore
    }
  }, []);

  const restorePlayer = useCallback(() => {
    setIsDismissed(false);
    try {
      sessionStorage.setItem('sbcc-music-dismissed', '0');
    } catch {
      // ignore
    }
  }, []);

  const pauseForVideo = useCallback(() => {
    if (isPlayingRef.current) {
      controlsRef.current?.pause();
      setPausedForVideo(true);
    }
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        isMuted,
        isDismissed,
        pausedForVideo,
        isReady,
        isLoading,
        error,
        volume,
        registerControls,
        setPlayerState,
        togglePlay,
        toggleMute,
        setVolume,
        dismissPlayer,
        restorePlayer,
        pauseForVideo,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useMediaAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useMediaAudio must be used inside MediaAudioProvider.');
  return ctx;
}
