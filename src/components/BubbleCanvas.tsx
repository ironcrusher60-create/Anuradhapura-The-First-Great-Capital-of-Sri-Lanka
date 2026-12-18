import { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  wobblePhase: number;
  wobbleSpeed: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  depth: number;
}

interface DustParticle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

export function BubbleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, active: false };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    const bubbleCount = width < 768 ? 16 : 26;
    const dustCount = width < 768 ? 22 : 42;

    const createBubble = (randomY = false): Bubble => {
      const depth = 0.45 + Math.random() * 0.55;
      const r = (10 + Math.random() * 28) * depth;
      const maxLife = 420 + Math.random() * 480;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + r + Math.random() * 80,
        r,
        vy: -(0.28 + Math.random() * 0.52) * depth,
        vx: (Math.random() - 0.5) * 0.25,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.012 + Math.random() * 0.018,
        alpha: 0,
        maxAlpha: 0.14 + Math.random() * 0.18,
        life: randomY ? Math.random() * maxLife * 0.7 : 0,
        maxLife,
        depth,
      };
    };

    const createDust = (randomY = false): DustParticle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      r: 0.9 + Math.random() * 2.1,
      vy: -(0.12 + Math.random() * 0.3),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.2 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    });

    const bubbles: Bubble[] = Array.from({ length: bubbleCount }, () => createBubble(true));
    const dust: DustParticle[] = Array.from({ length: dustCount }, () => createDust(true));

    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Golden floating dust particles
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        if (!reducedMotion) {
          p.phase += 0.025;
          p.x += p.vx + Math.sin(p.phase) * 0.14;
          p.y += p.vy;
          if (p.y < -12) {
            dust[i] = createDust(false);
            continue;
          }
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }
        const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(245, 211, 122, ${glowAlpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${(glowAlpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Realistic glass reflection bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        if (!reducedMotion) {
          b.life += 1;
          b.wobblePhase += b.wobbleSpeed;
          b.x += b.vx + Math.sin(b.wobblePhase) * 0.32 * b.depth;
          b.y += b.vy;

          // Smooth pointer / touch deflection
          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const influenceRadius = 135;
            if (distSq < influenceRadius * influenceRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = ((influenceRadius - dist) / influenceRadius) * 1.45;
              b.x += (dx / dist) * force;
              b.y += (dy / dist) * force * 0.6;
            }
          }

          const progress = b.life / b.maxLife;
          if (progress < 0.15) {
            b.alpha = b.maxAlpha * (progress / 0.15);
          } else if (progress > 0.8) {
            b.alpha = b.maxAlpha * Math.max(0, (1 - progress) / 0.2);
          } else {
            b.alpha = b.maxAlpha;
          }

          if (b.life >= b.maxLife || b.y < -b.r * 2) {
            bubbles[i] = createBubble(false);
            continue;
          }
        } else {
          b.alpha = b.maxAlpha * 0.6;
        }

        if (b.alpha <= 0.01) continue;

        ctx.save();
        ctx.translate(b.x, b.y);

        // Subtle translucent glass body with 3D rim gradient
        const bodyGrad = ctx.createRadialGradient(
          -b.r * 0.32,
          -b.r * 0.32,
          b.r * 0.1,
          0,
          0,
          b.r
        );
        bodyGrad.addColorStop(0, `rgba(255, 250, 235, ${(b.alpha * 0.35).toFixed(3)})`);
        bodyGrad.addColorStop(0.65, `rgba(255, 248, 225, ${(b.alpha * 0.08).toFixed(3)})`);
        bodyGrad.addColorStop(0.92, `rgba(232, 200, 114, ${(b.alpha * 0.55).toFixed(3)})`);
        bodyGrad.addColorStop(1, `rgba(255, 255, 255, ${(b.alpha * 0.72).toFixed(3)})`);

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.arc(0, 0, b.r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp delicate glass rim
        ctx.strokeStyle = `rgba(255, 252, 240, ${(b.alpha * 0.65).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Curved specular reflection highlight (top-left)
        ctx.beginPath();
        ctx.arc(0, 0, b.r * 0.74, Math.PI * 1.12, Math.PI * 1.52);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(b.alpha * 1.35).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.1, b.r * 0.08);
        ctx.lineCap = 'round';
        ctx.stroke();

        // Tiny secondary dot glint
        ctx.fillStyle = `rgba(255, 250, 235, ${(b.alpha * 1.4).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(-b.r * 0.38, -b.r * 0.38, Math.max(1, b.r * 0.09), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="bubble-canvas"
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20"
    />
  );
}
