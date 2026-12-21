'use client';

import { useEffect, useRef } from 'react';
import { SNOW_CONFIG } from './snow.config';

type Flake = {
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  alpha: number;
  pushX: number; // extra velocity from the mouse, fades out over time
  pushY: number;
};

export default function SnowEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Draw the soft flake once, then stamp it: much cheaper than a gradient per flake
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 16;
    const spriteCtx = sprite.getContext('2d')!;
    const glow = spriteCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    glow.addColorStop(0, 'rgba(255,255,255,1)');
    glow.addColorStop(0.45, 'rgba(255,255,255,0.8)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    spriteCtx.fillStyle = glow;
    spriteCtx.fillRect(0, 0, 16, 16);

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = performance.now();
    const mouse = { x: -9999, y: -9999 };

    const createFlake = (): Flake => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 2 + Math.random() * 5,
      speed: 0.4 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
      pushX: 0,
      pushY: 0,
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = width < 768 ? SNOW_CONFIG.mobileFlakes : SNOW_CONFIG.desktopFlakes;
      // Keep existing flakes so mobile address-bar resizes do not restart the snow
      if (flakes.length !== count) flakes = Array.from({ length: count }, createFlake);
    };

    const draw = (now: number) => {
      // Same speed on 60Hz and 144Hz screens; capped after the tab has been hidden
      const step = Math.min((now - last) / 16.7, 3);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        const dx = flake.x - mouse.x;
        const dy = flake.y - mouse.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < SNOW_CONFIG.mouseRadius) {
          const force = (1 - distance / SNOW_CONFIG.mouseRadius) * 0.6 * step;
          flake.pushX += (dx / distance) * force;
          flake.pushY += (dy / distance) * force;
        }

        const damping = Math.pow(0.93, step);
        flake.pushX *= damping;
        flake.pushY *= damping;
        flake.phase += 0.012 * step;
        flake.x += (Math.sin(flake.phase) * 0.4 + flake.pushX) * step;
        flake.y += (flake.speed + flake.pushY) * step;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        else if (flake.x < -10) flake.x = width + 10;

        ctx.globalAlpha = flake.alpha;
        ctx.drawImage(sprite, flake.x, flake.y, flake.size, flake.size);
      }
      frame = requestAnimationFrame(draw);
    };

    // Only a real mouse pushes the snow; touch scrolling on phones leaves it alone
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    const onPointerLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  if (!SNOW_CONFIG.enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      data-snow
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 40 }}
    />
  );
}
