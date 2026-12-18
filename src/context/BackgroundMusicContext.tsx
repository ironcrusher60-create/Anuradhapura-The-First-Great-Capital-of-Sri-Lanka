import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  YOUTUBE_VIDEO_ID,
  clampMusicVolume,
  mapYouTubeErrorCodeToReason,
  parseStoredVolume,
  resolveMusicStatus,
  toYouTubeVolumePercent,
  type MusicPlaybackStatus,
  type MusicUnavailableReason,
} from '../utils/musicPlayerLogic';
import { typingAudio } from '../utils/typingAudio';
import {
  loadYouTubeIframeApi,
  type YouTubePlayerInstance,
} from '../utils/youtubeIframeApi';

const BGM_PLAY_PREF_KEY = 'anuradhapura-yt-bgm-wants-play';
const BGM_MUTE_PREF_KEY = 'anuradhapura-yt-bgm-muted';
const BGM_VOLUME_PREF_KEY = 'anuradhapura-yt-bgm-volume';

interface GlobalYtBgmRecord {
  host: HTMLDivElement;
  player: YouTubePlayerInstance | null;
  ready: boolean;
  initializing: boolean;
  errorCode: number | null;
  unavailableReason: MusicUnavailableReason;
  autoplayAttempted: boolean;
}

declare global {
  interface Window {
    __anuradhapuraYtBgm?: GlobalYtBgmRecord;
  }
}

function ensureGlobalYtHost(): HTMLDivElement | null {
  if (typeof window === 'undefined' || !document.body) return null;

  let existing = document.querySelector<HTMLDivElement>('[data-global-bgm="true"]');
  if (!existing) {
    existing = document.createElement('div');
    existing.setAttribute('data-global-bgm', 'true');
    existing.setAttribute('data-yt-video-id', YOUTUBE_VIDEO_ID);
    existing.setAttribute('aria-hidden', 'true');
    existing.style.position = 'fixed';
    existing.style.right = '12px';
    existing.style.bottom = '12px';
    existing.style.width = '200px';
    existing.style.height = '113px';
    existing.style.opacity = '0.001';
    existing.style.pointerEvents = 'none';
    existing.style.zIndex = '-1';
    existing.style.overflow = 'hidden';

    const slot = document.createElement('div');
    slot.id = 'anuradhapura-yt-player-slot';
    existing.appendChild(slot);
    document.body.appendChild(existing);
  }

  return existing;
}

interface BackgroundMusicContextValue {
  status: MusicPlaybackStatus;
  isLoading: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  autoplayBlocked: boolean;
  unavailableReason: MusicUnavailableReason;
  errorCode: number | null;
  videoId: string;
  playMusic: () => void;
  pauseMusic: () => void;
  togglePlayPause: () => void;
  toggleMute: () => void;
  toggleMusicPower: () => void;
  setVolume: (nextVol: number) => void;
  retryLoad: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextValue | null>(null);

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const [wantsPlay, setWantsPlay] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(BGM_PLAY_PREF_KEY) !== 'false';
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(BGM_MUTE_PREF_KEY) === 'true';
  });

  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window === 'undefined') return 0.42;
    return parseStoredVolume(window.localStorage.getItem(BGM_VOLUME_PREF_KEY), 0.42);
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [wasInterrupted, setWasInterrupted] = useState(false);
  const [unavailableReason, setUnavailableReason] = useState<MusicUnavailableReason>(null);
  const [errorCode, setErrorCode] = useState<number | null>(null);
  const [mountAttempt, setMountAttempt] = useState(0);

  const wantsPlayRef = useRef(wantsPlay);
  const isMutedRef = useRef(isMuted);
  const volumeRef = useRef(volume);
  const intentionalPauseRef = useRef(!wantsPlay);
  const autoplayCheckTimerRef = useRef<number | null>(null);
  const fadeRafRef = useRef(0);
  const mountedRef = useRef(true);

  wantsPlayRef.current = wantsPlay;
  isMutedRef.current = isMuted;
  volumeRef.current = volume;

  const clearAutoplayTimer = useCallback(() => {
    if (autoplayCheckTimerRef.current !== null) {
      window.clearTimeout(autoplayCheckTimerRef.current);
      autoplayCheckTimerRef.current = null;
    }
  }, []);

  const rampYtVolume = useCallback(
    (
      player: YouTubePlayerInstance,
      fromVol01: number,
      targetVol01: number,
      durationMs: number,
      onFinish?: () => void
    ) => {
      if (fadeRafRef.current) {
        window.cancelAnimationFrame(fadeRafRef.current);
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const ratio = Math.min(1, (now - startTime) / Math.max(16, durationMs));
        const current = fromVol01 + (targetVol01 - fromVol01) * ratio;
        try {
          player.setVolume(toYouTubeVolumePercent(current));
        } catch {
          // Ignore transient iframe readiness error
        }

        if (ratio < 1) {
          fadeRafRef.current = window.requestAnimationFrame(step);
        } else {
          fadeRafRef.current = 0;
          onFinish?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(step);
    },
    []
  );

  // Sync typing keyboard sound gain softly below active background music
  useEffect(() => {
    typingAudio.setBgmAudible(isPlaying && !isMuted && volume > 0.02);
  }, [isPlaying, isMuted, volume]);

  useEffect(() => {
    window.localStorage.setItem(BGM_PLAY_PREF_KEY, String(wantsPlay));
  }, [wantsPlay]);

  useEffect(() => {
    window.localStorage.setItem(BGM_MUTE_PREF_KEY, String(isMuted));
  }, [isMuted]);

  useEffect(() => {
    window.localStorage.setItem(BGM_VOLUME_PREF_KEY, String(volume));
  }, [volume]);

  const scheduleAutoplayVerification = useCallback(
    (player: YouTubePlayerInstance, allowBufferingGrace = true) => {
      clearAutoplayTimer();
      autoplayCheckTimerRef.current = window.setTimeout(() => {
        if (!mountedRef.current) return;
        const YT = window.YT;
        if (!YT) return;

        let state = -1;
        try {
          state = player.getPlayerState();
        } catch {
          return;
        }

        if (state === YT.PlayerState.PLAYING) {
          setIsPlaying(true);
          setIsLoading(false);
          setAutoplayBlocked(false);
          return;
        }

        if (state === YT.PlayerState.BUFFERING && allowBufferingGrace) {
          scheduleAutoplayVerification(player, false);
          return;
        }

        // Browser paused or blocked unmuted autoplay cleanly -> surface honest enable prompt
        if (wantsPlayRef.current && !intentionalPauseRef.current) {
          setIsLoading(false);
          setIsPlaying(false);
          setAutoplayBlocked(true);
        }
      }, allowBufferingGrace ? 2200 : 1800);
    },
    [clearAutoplayTimer]
  );

  useEffect(() => {
    mountedRef.current = true;
    const host = ensureGlobalYtHost();
    if (!host) return;

    const existingRecord = window.__anuradhapuraYtBgm;
    if (existingRecord?.player && existingRecord.ready) {
      setIsLoading(false);
      setUnavailableReason(existingRecord.unavailableReason);
      setErrorCode(existingRecord.errorCode);
      try {
        const currentState = existingRecord.player.getPlayerState();
        const YT = window.YT;
        if (YT && currentState === YT.PlayerState.PLAYING) {
          setIsPlaying(true);
          setAutoplayBlocked(false);
        }
      } catch {
        // Ignore
      }
      return;
    }

    if (existingRecord?.initializing) {
      return;
    }

    const record: GlobalYtBgmRecord = {
      host,
      player: null,
      ready: false,
      initializing: true,
      errorCode: null,
      unavailableReason: null,
      autoplayAttempted: false,
    };
    window.__anuradhapuraYtBgm = record;

    setIsLoading(true);
    setUnavailableReason(null);
    setErrorCode(null);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (!mountedRef.current) return;

        let targetEl = document.getElementById('anuradhapura-yt-player-slot');
        if (!targetEl) {
          targetEl = document.createElement('div');
          targetEl.id = 'anuradhapura-yt-player-slot';
          host.innerHTML = '';
          host.appendChild(targetEl);
        }

        const player = new YT.Player(targetEl, {
          width: 200,
          height: 113,
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: wantsPlayRef.current ? 1 : 0,
            controls: 0,
            disablekb: 1,
            enablejsapi: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            origin: window.location.origin,
            playlist: YOUTUBE_VIDEO_ID,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              record.player = event.target;
              record.ready = true;
              record.initializing = false;

              try {
                const iframe = event.target.getIframe();
                if (iframe) {
                  iframe.setAttribute('tabindex', '-1');
                  iframe.setAttribute('aria-hidden', 'true');
                  iframe.setAttribute(
                    'title',
                    'Anuradhapura Heritage YouTube Background Music Player'
                  );
                }
              } catch {
                // Ignore
              }

              try {
                event.target.setVolume(
                  isMutedRef.current ? 0 : toYouTubeVolumePercent(volumeRef.current)
                );
                if (isMutedRef.current) {
                  event.target.mute();
                } else {
                  event.target.unMute();
                }
              } catch {
                // Ignore
              }

              if (!mountedRef.current) return;

              if (wantsPlayRef.current) {
                intentionalPauseRef.current = false;
                record.autoplayAttempted = true;
                try {
                  event.target.playVideo();
                } catch {
                  // Verification check below handles blocked autoplay
                }
                scheduleAutoplayVerification(event.target, true);
              } else {
                intentionalPauseRef.current = true;
                setIsLoading(false);
                setIsPlaying(false);
              }
            },
            onStateChange: (event) => {
              if (!mountedRef.current) return;
              const state = event.data;

              if (state === YT.PlayerState.PLAYING) {
                clearAutoplayTimer();
                record.unavailableReason = null;
                record.errorCode = null;
                setUnavailableReason(null);
                setErrorCode(null);
                setIsLoading(false);
                setAutoplayBlocked(false);
                setWasInterrupted(false);
                setIsPlaying(true);
                intentionalPauseRef.current = false;
                return;
              }

              if (state === YT.PlayerState.PAUSED) {
                setIsLoading(false);
                setIsPlaying(false);
                if (!intentionalPauseRef.current && record.autoplayAttempted) {
                  setWasInterrupted(true);
                }
                return;
              }

              if (state === YT.PlayerState.ENDED) {
                // Seamless fallback loop in addition to loop=1 & playlist=VIDEO_ID
                if (!intentionalPauseRef.current) {
                  try {
                    event.target.seekTo(0, true);
                    event.target.playVideo();
                  } catch {
                    setIsPlaying(false);
                  }
                } else {
                  setIsPlaying(false);
                }
              }
            },
            onError: (event) => {
              clearAutoplayTimer();
              record.initializing = false;
              const reason = mapYouTubeErrorCodeToReason(event.data);
              record.errorCode = event.data;
              record.unavailableReason = reason;

              if (!mountedRef.current) return;
              // Never substitute another song; surface clear unavailable notice
              setIsLoading(false);
              setIsPlaying(false);
              setAutoplayBlocked(false);
              setErrorCode(event.data);
              setUnavailableReason(reason);
            },
          },
        });

        record.player = player;
      })
      .catch(() => {
        clearAutoplayTimer();
        record.initializing = false;
        record.unavailableReason = 'network';
        record.errorCode = null;
        if (!mountedRef.current) return;
        setIsLoading(false);
        setIsPlaying(false);
        setAutoplayBlocked(false);
        setUnavailableReason('network');
        setErrorCode(null);
      });

    return () => {
      mountedRef.current = false;
      clearAutoplayTimer();
      // Intentionally DO NOT destroy window.__anuradhapuraYtBgm so audio persists continuously
    };
  }, [clearAutoplayTimer, mountAttempt, scheduleAutoplayVerification]);

  const playMusic = useCallback(() => {
    const record = window.__anuradhapuraYtBgm;
    if (!record || record.unavailableReason) return;

    intentionalPauseRef.current = false;
    setWantsPlay(true);
    setWasInterrupted(false);
    setAutoplayBlocked(false);

    const player = record.player;
    if (!player || !record.ready) return;

    if (isMutedRef.current) {
      setIsMuted(false);
      try {
        player.unMute();
      } catch {
        // Ignore
      }
    }

    try {
      player.unMute();
      player.setVolume(0);
      player.playVideo();
      rampYtVolume(player, 0, volumeRef.current, 650);
    } catch {
      setAutoplayBlocked(true);
      setIsPlaying(false);
      return;
    }

    scheduleAutoplayVerification(player, false);
  }, [rampYtVolume, scheduleAutoplayVerification]);

  const pauseMusic = useCallback(() => {
    clearAutoplayTimer();
    const record = window.__anuradhapuraYtBgm;

    intentionalPauseRef.current = true;
    setWantsPlay(false);
    setAutoplayBlocked(false);
    setWasInterrupted(false);

    const player = record?.player;
    if (!player || !record?.ready) {
      setIsPlaying(false);
      return;
    }

    if (isPlaying) {
      rampYtVolume(player, volumeRef.current, 0, 320, () => {
        if (intentionalPauseRef.current) {
          try {
            player.pauseVideo();
          } catch {
            // Ignore
          }
          setIsPlaying(false);
        }
      });
    } else {
      try {
        player.pauseVideo();
      } catch {
        // Ignore
      }
      setIsPlaying(false);
    }
  }, [clearAutoplayTimer, isPlaying, rampYtVolume]);

  const togglePlayPause = useCallback(() => {
    if (unavailableReason) return;
    if (isPlaying && !isMuted) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [isMuted, isPlaying, pauseMusic, playMusic, unavailableReason]);

  const toggleMute = useCallback(() => {
    const record = window.__anuradhapuraYtBgm;
    const player = record?.player;
    const nextMuted = !isMutedRef.current;
    setIsMuted(nextMuted);

    if (!player || !record?.ready) return;

    if (nextMuted) {
      rampYtVolume(player, volumeRef.current, 0, 240, () => {
        try {
          player.mute();
        } catch {
          // Ignore
        }
      });
    } else {
      try {
        player.unMute();
      } catch {
        // Ignore
      }
      if (!isPlaying && wantsPlayRef.current) {
        playMusic();
      } else {
        rampYtVolume(player, 0, volumeRef.current, 280);
      }
    }
  }, [isPlaying, playMusic, rampYtVolume]);

  const toggleMusicPower = useCallback(() => {
    if (unavailableReason) return;
    if (isPlaying && !isMuted) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [isMuted, isPlaying, pauseMusic, playMusic, unavailableReason]);

  const setVolume = useCallback((nextRaw: number) => {
    const clamped = clampMusicVolume(nextRaw);
    setVolumeState(clamped);

    const record = window.__anuradhapuraYtBgm;
    const player = record?.player;
    if (!player || !record?.ready) return;

    if (clamped > 0 && isMutedRef.current) {
      setIsMuted(false);
      try {
        player.unMute();
      } catch {
        // Ignore
      }
    }

    try {
      player.setVolume(toYouTubeVolumePercent(clamped));
    } catch {
      // Ignore
    }
  }, []);

  const retryLoad = useCallback(() => {
    clearAutoplayTimer();
    const record = window.__anuradhapuraYtBgm;
    if (record?.player) {
      try {
        record.player.destroy();
      } catch {
        // Ignore
      }
    }
    if (record?.host) {
      record.host.remove();
    }
    window.__anuradhapuraYtBgm = undefined;
    window.__anuradhapuraYtApiPromise = undefined;
    setWantsPlay(true);
    intentionalPauseRef.current = false;
    setMountAttempt((n) => n + 1);
  }, [clearAutoplayTimer]);

  const status = useMemo(
    () =>
      resolveMusicStatus({
        isLoading,
        isPlaying,
        isMuted,
        autoplayBlocked,
        wasInterrupted,
        unavailableReason,
      }),
    [autoplayBlocked, isLoading, isMuted, isPlaying, unavailableReason, wasInterrupted]
  );

  const value = useMemo<BackgroundMusicContextValue>(
    () => ({
      status,
      isLoading,
      isPlaying,
      isMuted,
      volume,
      autoplayBlocked,
      unavailableReason,
      errorCode,
      videoId: YOUTUBE_VIDEO_ID,
      playMusic,
      pauseMusic,
      togglePlayPause,
      toggleMute,
      toggleMusicPower,
      setVolume,
      retryLoad,
    }),
    [
      autoplayBlocked,
      errorCode,
      isLoading,
      isMuted,
      isPlaying,
      pauseMusic,
      playMusic,
      retryLoad,
      setVolume,
      status,
      toggleMute,
      toggleMusicPower,
      togglePlayPause,
      unavailableReason,
      volume,
    ]
  );

  return (
    <BackgroundMusicContext.Provider value={value}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic(): BackgroundMusicContextValue {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) {
    throw new Error('useBackgroundMusic must be used within BackgroundMusicProvider');
  }
  return ctx;
}
