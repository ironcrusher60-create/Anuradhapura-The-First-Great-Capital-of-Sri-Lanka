import { useEffect, useMemo, useRef, useState } from 'react';
import { computeNextCharDelayMs, segmentGraphemes } from '../utils/typewriterLogic';
import { typingAudio } from '../utils/typingAudio';

interface TypewriterTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'blockquote';
  className?: string;
  /** Base milliseconds per grapheme cluster */
  speedMs?: number;
  /** Optional delay in ms before typing begins once in view */
  startDelayMs?: number;
  /** Show blinking typing cursor while actively typing */
  showCursor?: boolean;
  /** Emit synchronized Web Audio keystrokes while typing */
  enableSound?: boolean;
  /** External trigger guard (e.g. wait for PageLoader completion in Hero) */
  ready?: boolean;
  /** Trigger immediately without waiting for IntersectionObserver */
  immediate?: boolean;
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  as: Tag = 'p',
  className = '',
  speedMs = 24,
  startDelayMs = 0,
  showCursor = true,
  enableSound = true,
  ready = true,
  immediate = false,
  onComplete,
}: TypewriterTextProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const clusters = useMemo(() => segmentGraphemes(text), [text]);
  const [inView, setInView] = useState(immediate);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [visibleCount, setVisibleCount] = useState<number>(
    reducedMotion ? clusters.length : 0
  );
  const [isTyping, setIsTyping] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (immediate) {
      setInView(true);
      return;
    }
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-4% 0px -8% 0px', threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (!ready || !inView) {
      return;
    }

    if (reducedMotion || clusters.length === 0) {
      setVisibleCount(clusters.length);
      setIsTyping(false);
      onCompleteRef.current?.();
      return;
    }

    let cancelled = false;
    let timerId = 0;
    let currentIndex = 0;

    setVisibleCount(0);
    setIsTyping(true);

    const step = () => {
      if (cancelled) return;
      if (currentIndex >= clusters.length) {
        setIsTyping(false);
        onCompleteRef.current?.();
        return;
      }

      const nextChar = clusters[currentIndex];
      currentIndex += 1;
      setVisibleCount(currentIndex);

      if (enableSound) {
        typingAudio.playKeystroke(nextChar);
      }

      if (currentIndex >= clusters.length) {
        setIsTyping(false);
        onCompleteRef.current?.();
        return;
      }

      const delay = computeNextCharDelayMs(nextChar, speedMs, Math.random());
      timerId = window.setTimeout(step, delay);
    };

    timerId = window.setTimeout(step, Math.max(0, startDelayMs));

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      setIsTyping(false);
    };
  }, [clusters, enableSound, inView, ready, reducedMotion, speedMs, startDelayMs]);

  const displayedText = clusters.slice(0, visibleCount).join('');

  return (
    <Tag
      ref={hostRef as never}
      aria-label={text}
      className={className}
    >
      <span className="transition-opacity duration-200">{displayedText}</span>
      {showCursor && isTyping && (
        <span
          data-testid="typewriter-cursor"
          aria-hidden="true"
          className="inline-block w-[2px] h-[0.95em] ml-1 align-middle bg-[#D4AF37] animate-caret-blink"
        />
      )}
    </Tag>
  );
}
