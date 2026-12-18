export interface YouTubePlayerVars {
  autoplay?: 0 | 1;
  controls?: 0 | 1;
  disablekb?: 0 | 1;
  enablejsapi?: 0 | 1;
  fs?: 0 | 1;
  loop?: 0 | 1;
  modestbranding?: 0 | 1;
  origin?: string;
  playlist?: string;
  playsinline?: 0 | 1;
  rel?: 0 | 1;
}

export interface YouTubePlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  setVolume: (volumePercent: number) => void;
  getVolume: () => number;
  getPlayerState: () => number;
  getCurrentTime: () => number;
  getIframe: () => HTMLIFrameElement;
  destroy: () => void;
}

export interface YouTubePlayerOptions {
  width?: number | string;
  height?: number | string;
  videoId: string;
  playerVars?: YouTubePlayerVars;
  events?: {
    onReady?: (event: { target: YouTubePlayerInstance }) => void;
    onStateChange?: (event: { target: YouTubePlayerInstance; data: number }) => void;
    onError?: (event: { target: YouTubePlayerInstance; data: number }) => void;
  };
}

export interface YouTubeNamespace {
  Player: new (
    element: HTMLElement | string,
    options: YouTubePlayerOptions
  ) => YouTubePlayerInstance;
  PlayerState: {
    UNSTARTED: -1;
    ENDED: 0;
    PLAYING: 1;
    PAUSED: 2;
    BUFFERING: 3;
    CUED: 5;
  };
}

declare global {
  interface Window {
    YT?: YouTubeNamespace;
    onYouTubeIframeAPIReady?: () => void;
    __anuradhapuraYtApiPromise?: Promise<YouTubeNamespace>;
  }
}

export function loadYouTubeIframeApi(timeoutMs = 10000): Promise<YouTubeNamespace> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window is not available'));
  }

  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }

  if (window.__anuradhapuraYtApiPromise) {
    return window.__anuradhapuraYtApiPromise;
  }

  window.__anuradhapuraYtApiPromise = new Promise<YouTubeNamespace>((resolve, reject) => {
    let settled = false;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      window.__anuradhapuraYtApiPromise = undefined;
      reject(new Error('Timed out loading YouTube IFrame API'));
    }, timeoutMs);

    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try {
        previousReady?.();
      } catch {
        // Ignore third-party callback failures
      }
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (window.YT && typeof window.YT.Player === 'function') {
        resolve(window.YT);
      } else {
        window.__anuradhapuraYtApiPromise = undefined;
        reject(new Error('YouTube IFrame API loaded without YT.Player'));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src^="https://www.youtube.com/iframe_api"]'
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        window.__anuradhapuraYtApiPromise = undefined;
        reject(new Error('Failed to load YouTube IFrame API script'));
      };
      document.head.appendChild(script);
    }
  });

  return window.__anuradhapuraYtApiPromise;
}
