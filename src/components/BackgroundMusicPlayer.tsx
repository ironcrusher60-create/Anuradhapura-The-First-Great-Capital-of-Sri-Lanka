import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Music,
  Pause,
  Play,
  Power,
  RotateCw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useBackgroundMusic } from '../context/BackgroundMusicContext';
import { useLanguage } from '../context/LanguageContext';
import { YOUTUBE_WATCH_URL } from '../utils/musicPlayerLogic';

export function BackgroundMusicPlayer() {
  const { t } = useLanguage();
  const {
    status,
    isPlaying,
    isMuted,
    volume,
    autoplayBlocked,
    unavailableReason,
    playMusic,
    togglePlayPause,
    toggleMute,
    toggleMusicPower,
    setVolume,
    retryLoad,
  } = useBackgroundMusic();

  const [noticeDismissed, setNoticeDismissed] = useState(false);

  useEffect(() => {
    if (status === 'unavailable') {
      setNoticeDismissed(false);
    }
  }, [status, unavailableReason]);

  const isAudible = status === 'playing';
  const isUnavailable = status === 'unavailable';

  const statusText =
    status === 'unavailable'
      ? t.music.statusUnavailable
      : status === 'loading'
        ? t.music.statusLoading
        : status === 'playing'
          ? t.music.statusPlaying
          : status === 'muted'
            ? t.music.statusMuted
            : status === 'blocked'
              ? t.music.statusBlocked
              : status === 'interrupted'
                ? t.music.statusInterrupted
                : t.music.statusPaused;

  const unavailableMessage =
    unavailableReason === 'embed_disabled'
      ? t.music.unavailableEmbedDisabled
      : unavailableReason === 'not_found'
        ? t.music.unavailableNotFound
        : unavailableReason === 'network'
          ? t.music.unavailableNetwork
          : t.music.unavailableGeneric;

  return (
    <div
      data-testid="background-music-player"
      data-music-status={status}
      aria-label={t.music.title}
      className="pointer-events-none flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]"
    >
      {/* Clear notice if YouTube embedding is disabled or video becomes unavailable — no silent song substitution */}
      {isUnavailable && !noticeDismissed && (
        <div
          role="status"
          data-testid="music-unavailable-notice"
          className="pointer-events-auto max-w-xs sm:max-w-sm rounded-xl bg-[#0B1324]/95 backdrop-blur-xl border border-[#D4AF37]/50 text-[#FBF9F5] px-3.5 py-2.5 shadow-[0_14px_38px_rgba(6,10,22,0.58)] flex flex-col gap-2"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <p className="text-[11px] sm:text-xs leading-relaxed text-[#F7E7B8] flex-1">
              {unavailableMessage}
            </p>
            <button
              type="button"
              onClick={() => setNoticeDismissed(true)}
              aria-label="Dismiss notice"
              className="p-0.5 rounded hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              data-testid="music-retry-btn"
              onClick={() => {
                setNoticeDismissed(false);
                retryLoad();
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-medium text-slate-200 transition-colors cursor-pointer"
            >
              <RotateCw className="w-3 h-3" />
              <span>{t.music.retry}</span>
            </button>
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37] hover:bg-[#E5C45E] text-[#0B1324] text-[11px] font-semibold transition-colors"
            >
              <span>{t.music.openOnYouTube}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}

      {/* Unobtrusive prompt shown ONLY if browser genuinely blocked autoplay or playback interrupted */}
      {!isUnavailable && (autoplayBlocked || status === 'interrupted') && (
        <button
          type="button"
          data-testid="enable-bgm-btn"
          onClick={playMusic}
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#C89D48] via-[#E2BE6E] to-[#C89D48] hover:brightness-105 text-[#0B1324] text-[11px] sm:text-xs font-semibold shadow-[0_8px_24px_rgba(11,19,36,0.45)] border border-[#F5DE9E]/75 transition-transform hover:scale-105 cursor-pointer max-w-[320px] sm:max-w-none text-left leading-snug"
        >
          <Music className="w-3.5 h-3.5 shrink-0" />
          <span>
            {status === 'interrupted' ? t.music.resumeButton : t.music.enableButton}
          </span>
        </button>
      )}

      {/* Sleek Royal Dark Navy & Gold Glassmorphism Floating Music Control Panel */}
      <div
        data-testid="music-control-bar"
        className="pointer-events-auto px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-[#0B1324]/92 dark:bg-[#0A1120]/94 backdrop-blur-xl border border-[#D4AF37]/45 text-[#FBF9F5] shadow-[0_14px_38px_rgba(6,10,22,0.55)] flex items-center gap-2 sm:gap-3"
      >
        {/* Animated Sound-Wave Visualizer */}
        <div
          aria-hidden="true"
          className="flex items-end gap-[2.5px] h-4 w-5 shrink-0 justify-center"
        >
          <span
            className={`w-[2.5px] rounded-full bg-[#D4AF37] ${
              isAudible ? 'h-4 animate-wave-bar-1' : 'h-1.5 opacity-45'
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#F2D58A] ${
              isAudible ? 'h-4 animate-wave-bar-2' : 'h-2 opacity-45'
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#D4AF37] ${
              isAudible ? 'h-4 animate-wave-bar-3' : 'h-1.5 opacity-45'
            }`}
          />
          <span
            className={`w-[2.5px] rounded-full bg-[#F2D58A] ${
              isAudible ? 'h-4 animate-wave-bar-4' : 'h-2.5 opacity-45'
            }`}
          />
        </div>

        {/* Track Title & Live Status (Desktop) */}
        <div className="min-w-0 hidden md:block pr-1">
          <p className="text-[11px] font-semibold tracking-wide text-[#F7E7B8] truncate max-w-[215px]">
            {t.music.trackLabel}
          </p>
          <p className="text-[10px] text-slate-300/90 truncate max-w-[215px]">
            {statusText}
          </p>
        </div>

        {/* Music ON / OFF Power Toggle */}
        <button
          type="button"
          data-testid="music-power-btn"
          aria-pressed={isPlaying && !isMuted}
          aria-label={t.music.toggleOnOff}
          title={t.music.toggleOnOff}
          disabled={isUnavailable}
          onClick={toggleMusicPower}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 border disabled:opacity-45 disabled:cursor-not-allowed ${
            isPlaying && !isMuted
              ? 'bg-[#D4AF37] border-[#F4DB95]/60 text-[#0B1324] hover:bg-[#E5C45E]'
              : 'bg-white/10 border-white/10 text-slate-300 hover:bg-white/20'
          }`}
        >
          <Power className="w-3.5 h-3.5" />
        </button>

        {/* Play / Pause Button */}
        <button
          type="button"
          data-testid="music-play-pause-btn"
          aria-label={isPlaying && !isMuted ? t.music.pause : t.music.play}
          title={isPlaying && !isMuted ? t.music.pause : t.music.play}
          disabled={isUnavailable}
          onClick={togglePlayPause}
          className="w-8 h-8 rounded-full bg-[#16223D] hover:bg-[#1F2F54] border border-[#D4AF37]/30 text-[#F7E7B8] flex items-center justify-center transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
        >
          {isPlaying && !isMuted ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>

        {/* Mute / Unmute Button */}
        <button
          type="button"
          data-testid="music-mute-btn"
          aria-pressed={isMuted}
          aria-label={isMuted ? t.music.unmute : t.music.mute}
          title={isMuted ? t.music.unmute : t.music.mute}
          disabled={isUnavailable}
          onClick={toggleMute}
          className="w-8 h-8 rounded-full bg-[#16223D] hover:bg-[#1F2F54] border border-[#D4AF37]/30 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 disabled:opacity-45 disabled:cursor-not-allowed"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-amber-400" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#F2D58A]" />
          )}
        </button>

        {/* Volume Slider */}
        <div className="flex items-center gap-1.5 pl-0.5">
          <label htmlFor="bgm-volume-slider" className="sr-only">
            {t.music.volume}
          </label>
          <input
            id="bgm-volume-slider"
            data-testid="music-volume-slider"
            type="range"
            min={0}
            max={1}
            step={0.01}
            disabled={isUnavailable}
            value={isMuted ? 0 : volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label={t.music.volume}
            className="w-14 sm:w-20 accent-[#D4AF37] cursor-pointer h-1.5 disabled:opacity-45 disabled:cursor-not-allowed"
          />
        </div>
      </div>
    </div>
  );
}
