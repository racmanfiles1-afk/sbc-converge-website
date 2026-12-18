import { useEffect, useRef, useState } from 'react';
import { Loader2, Music, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useChurchData } from '../context/ChurchDataContext';
import { useMediaAudio } from '../context/AudioContext';
import { extractYoutubeId, isSafeHref } from '../utils/helpers';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
        BUFFERING: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (v: number) => void;
  destroy: () => void;
  loadVideoById: (id: string) => void;
}

let ytScriptPromise: Promise<void> | null = null;

function loadYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytScriptPromise) return ytScriptPromise;

  ytScriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById('yt-iframe-api');
    if (!existing) {
      const tag = document.createElement('script');
      tag.id = 'yt-iframe-api';
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => reject(new Error('Could not load YouTube player.'));
      document.head.appendChild(tag);
    }
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      resolve();
    };
    window.setTimeout(() => {
      if (window.YT && window.YT.Player) resolve();
    }, 6000);
  });
  return ytScriptPromise;
}

export function BackgroundMusicPlayer() {
  const { settings } = useChurchData();
  const {
    isPlaying,
    isMuted,
    isDismissed,
    pausedForVideo,
    isLoading,
    error,
    volume,
    registerControls,
    setPlayerState,
    togglePlay,
    toggleMute,
    setVolume,
    dismissPlayer,
  } = useMediaAudio();

  const [expanded, setExpanded] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const initPromiseRef = useRef<Promise<YTPlayerInstance | null> | null>(null);
  const isMutedRef = useRef(isMuted);
  const volumeRef = useRef(volume);
  isMutedRef.current = isMuted;
  volumeRef.current = volume;

  const videoId = extractYoutubeId(settings.musicYoutubeUrl) || 'Qo9Pk0p-HOI';
  const trackTitle = settings.musicTitle || 'Way Maker — Instrumental';

  useEffect(() => {
    const ensurePlayer = async (): Promise<YTPlayerInstance | null> => {
      if (playerRef.current) return playerRef.current;
      if (initPromiseRef.current) return initPromiseRef.current;
      if (!hostRef.current) return null;

      setPlayerState({ isLoading: true, error: null });
      initPromiseRef.current = (async () => {
        try {
          await loadYouTubeApi();
          if (!window.YT?.Player || !hostRef.current) {
            throw new Error('YouTube audio player unavailable.');
          }
          const mount = document.createElement('div');
          hostRef.current.replaceChildren(mount);

          const instance = await new Promise<YTPlayerInstance>((resolve, reject) => {
            const timeout = window.setTimeout(() => reject(new Error('Audio player timed out.')), 8000);
            new window.YT!.Player(mount, {
              height: 1,
              width: 1,
              videoId,
              playerVars: {
                autoplay: 0,
                controls: 0,
                loop: 1,
                playlist: videoId,
                modestbranding: 1,
                rel: 0,
                playsinline: 1,
              },
              events: {
                onReady: (ev) => {
                  window.clearTimeout(timeout);
                  ev.target.setVolume(volumeRef.current);
                  if (isMutedRef.current) ev.target.mute();
                  setPlayerState({ isReady: true, isLoading: false });
                  resolve(ev.target);
                },
                onStateChange: (ev) => {
                  const PS = window.YT?.PlayerState;
                  if (!PS) return;
                  if (ev.data === PS.PLAYING) {
                    setPlayerState({ isPlaying: true, isLoading: false, pausedForVideo: false });
                  } else if (ev.data === PS.PAUSED || ev.data === PS.ENDED) {
                    setPlayerState({ isPlaying: false, isLoading: false });
                  } else if (ev.data === PS.BUFFERING) {
                    setPlayerState({ isLoading: true });
                  }
                },
                onError: () => {
                  setPlayerState({
                    isPlaying: false,
                    isLoading: false,
                    error: 'Audio could not be streamed here. Open on YouTube instead.',
                  });
                },
              },
            });
          });
          playerRef.current = instance;
          return instance;
        } catch (err) {
          initPromiseRef.current = null;
          setPlayerState({
            isLoading: false,
            isPlaying: false,
            error: err instanceof Error ? err.message : 'Unable to start audio.',
          });
          return null;
        }
      })();
      return initPromiseRef.current;
    };

    registerControls({
      play: () => {
        void ensurePlayer().then((p) => {
          if (!p) return;
          try {
            p.setVolume(volumeRef.current);
            if (isMutedRef.current) p.mute();
            else p.unMute();
            p.playVideo();
          } catch {
            setPlayerState({ error: 'Click play again to allow audio playback.' });
          }
        });
      },
      pause: () => {
        try {
          playerRef.current?.pauseVideo();
          setPlayerState({ isPlaying: false });
        } catch {
          // ignore
        }
      },
      toggleMute: () => {
        try {
          if (!playerRef.current) return;
          if (playerRef.current.isMuted()) {
            playerRef.current.unMute();
          } else {
            playerRef.current.mute();
          }
        } catch {
          // ignore
        }
      },
      setVolume: (v: number) => {
        try {
          playerRef.current?.setVolume(v);
        } catch {
          // ignore
        }
      },
    });

    return () => {
      registerControls(null);
    };
  }, [registerControls, setPlayerState, videoId]);

  useEffect(() => {
    return () => {
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore
      }
      playerRef.current = null;
      initPromiseRef.current = null;
    };
  }, []);

  if (!settings.musicEnabled || isDismissed) return null;

  const statusText = error
    ? error
    : pausedForVideo
      ? 'Paused for video'
      : isLoading
        ? 'Connecting...'
        : isPlaying
          ? isMuted
            ? 'Playing (muted)'
            : 'Playing softly'
          : 'Worship instrumental · Tap play';

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Hidden YouTube iframe host (only populated after user clicks Play) */}
      <div
        ref={hostRef}
        aria-hidden="true"
        className="w-px h-px overflow-hidden opacity-0 pointer-events-none fixed -bottom-10 -right-10"
      />

      {!expanded ? (
        <div className="flex items-center bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700/90 rounded-xl shadow-lg overflow-hidden">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background worship music' : 'Play background worship music'}
            className="inline-flex items-center justify-center w-11 h-11 bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] dark:hover:bg-[#E7C25A] transition-colors shrink-0"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="hidden sm:flex flex-col text-left px-3.5 py-1.5 max-w-[200px] hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
          >
            <span className="text-xs font-semibold text-[#0F1F3D] dark:text-white truncate">
              {trackTitle}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {statusText}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="hidden sm:inline-flex items-center justify-center w-9 h-11 text-slate-600 dark:text-slate-300 hover:text-[#0F1F3D] dark:hover:text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={dismissPlayer}
            aria-label="Hide background music player"
            className="hidden sm:inline-flex items-center justify-center w-9 h-11 text-slate-400 hover:text-slate-700 dark:hover:text-white border-l border-slate-200 dark:border-slate-700/80 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="w-72 bg-white dark:bg-[#0F1B33] border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl p-4">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#0F1F3D]/10 dark:bg-[#D4A42B]/15 text-[#0F1F3D] dark:text-[#E7C25A] flex items-center justify-center shrink-0">
                <Music className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#0F1F3D] dark:text-white truncate">
                  {trackTitle}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {statusText}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Collapse music player"
              className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0F1F3D] text-white hover:bg-[#162B52] dark:bg-[#D4A42B] dark:text-[#080F1E] shrink-0"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shrink-0"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={isMuted ? 0 : volume}
              aria-label="Background music volume"
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1 accent-[#0F1F3D] dark:accent-[#D4A42B] cursor-pointer"
            />
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
            {isSafeHref(settings.musicYoutubeUrl) ? (
              <a
                href={settings.musicYoutubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 dark:text-slate-400 hover:underline"
              >
                Listen on YouTube
              </a>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={dismissPlayer}
              className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              Disable for session
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
