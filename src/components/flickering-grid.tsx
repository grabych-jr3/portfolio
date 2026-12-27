'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

const POINTER_RADIUS = 80;
const POINTER_BOOST = 0.45;

interface FlickeringGridProps {
  /** Squares take the text colour of the container, so set it with a `text-*` class. */
  className?: string;
  style?: CSSProperties;
  squareSize?: number;
  gap?: number;
  maxOpacity?: number;
  /** Chance per second for a square to change. */
  flickerChance?: number;
}

export const FlickeringGrid = ({
  className,
  style,
  squareSize = 3,
  gap = 4,
  maxOpacity = 0.22,
  flickerChance = 0.3,
}: FlickeringGridProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!container || !canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const step = squareSize + gap;
    let cols = 0;
    let rows = 0;
    let squares = new Float32Array(0);
    let color = '';
    let pointer: { x: number; y: number } | null = null;
    let visible = false;
    let frame = 0;
    let last = 0;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      // Offsets are relative to the canvas, which scrolls with the page.
      const rect = pointer ? canvas.getBoundingClientRect() : null;
      const px = pointer && rect ? pointer.x - rect.left : 0;
      const py = pointer && rect ? pointer.y - rect.top : 0;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      for (let col = 0; col < cols; col++) {
        for (let row = 0; row < rows; row++) {
          let alpha = squares[col * rows + row];
          if (rect) {
            const distance = Math.hypot(col * step - px, row * step - py);
            if (distance < POINTER_RADIUS) alpha += POINTER_BOOST * (1 - distance / POINTER_RADIUS);
          }
          ctx.globalAlpha = Math.min(alpha, 1);
          ctx.fillRect(col * step, row * step, squareSize, squareSize);
        }
      }
    };

    const readColor = () => {
      color = getComputedStyle(container).color;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { clientWidth, clientHeight } = container;
      canvas.width = Math.round(clientWidth * dpr);
      canvas.height = Math.round(clientHeight * dpr);
      cols = Math.ceil(clientWidth / step);
      rows = Math.ceil(clientHeight / step);
      squares = Float32Array.from({ length: cols * rows }, () => Math.random() * maxOpacity);
      draw();
    };

    const tick = (time: number) => {
      const delta = Math.min((time - last) / 1000, 0.1);
      last = time;
      for (let i = 0; i < squares.length; i++) {
        if (Math.random() < flickerChance * delta) squares[i] = Math.random() * maxOpacity;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (reduce.matches) {
        pointer = null;
        draw();
        return;
      }
      if (!visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const handlePointer = (e: PointerEvent) => {
      pointer = reduce.matches || e.pointerType !== 'mouse' ? null : { x: e.clientX, y: e.clientY };
    };
    const clearPointer = () => {
      pointer = null;
    };

    readColor();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(container);
    const themeObserver = new MutationObserver(() => {
      readColor();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    reduce.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('pointermove', handlePointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', clearPointer);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      reduce.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('pointermove', handlePointer);
      document.documentElement.removeEventListener('pointerleave', clearPointer);
    };
  }, [squareSize, gap, maxOpacity, flickerChance]);

  return (
    <div ref={containerRef} aria-hidden="true" style={style} className={cn('pointer-events-none overflow-hidden', className)}>
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
};
