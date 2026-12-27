'use client';

import { useEffect, useRef } from 'react';

// Canvas cannot use Tailwind classes; these mirror the theme tokens in globals.css.
const COLORS = { bg: '#080b0d', stroke: '#222d34', muted: '#93a1a9', accent: '#8fd0e3' };

interface NodeSpec {
  x: number;
  y: number;
  round?: boolean;
  label?: string;
}

interface Layout {
  nodes: NodeSpec[];
  edges: [number, number][];
}

// Positions are fractions of the hero box, kept around the edges so the centre text stays clear.
const WIDE: Layout = {
  nodes: [
    { x: 0.06, y: 0.3, label: 'api' },
    { x: 0.17, y: 0.17, round: true },
    { x: 0.14, y: 0.52, label: 'kafka' },
    { x: 0.05, y: 0.73, round: true },
    { x: 0.19, y: 0.82, label: 'redis', round: true },
    { x: 0.33, y: 0.89 },
    { x: 0.31, y: 0.15, label: 'search' },
    { x: 0.69, y: 0.14, round: true },
    { x: 0.83, y: 0.23, label: 'orders' },
    { x: 0.94, y: 0.38, label: 'postgres', round: true },
    { x: 0.85, y: 0.55, label: 'analyzer' },
    { x: 0.95, y: 0.72, round: true },
    { x: 0.81, y: 0.82, label: 'payments' },
    { x: 0.66, y: 0.89, round: true },
  ],
  edges: [
    [0, 1], [0, 2], [1, 6], [6, 2], [2, 3], [2, 4], [3, 4], [4, 5], [5, 13],
    [6, 7], [7, 8], [8, 9], [8, 10], [9, 10], [10, 11], [10, 12], [11, 12], [12, 13],
  ],
};

const NARROW: Layout = {
  nodes: [
    { x: 0.1, y: 0.14, label: 'api' },
    { x: 0.37, y: 0.19, round: true },
    { x: 0.66, y: 0.13, label: 'kafka' },
    { x: 0.9, y: 0.17, round: true },
    { x: 0.95, y: 0.36 },
    { x: 0.05, y: 0.74, round: true },
    { x: 0.16, y: 0.86, label: 'redis' },
    { x: 0.39, y: 0.92, round: true },
    { x: 0.68, y: 0.85, label: 'orders' },
    { x: 0.9, y: 0.91, label: 'postgres', round: true },
  ],
  edges: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [8, 9], [4, 8]],
};

const SIZE = 22;
const POOL = 36;
const HOVER_RADIUS = 160;

interface Message {
  active: boolean;
  from: number;
  to: number;
  t: number;
  speed: number;
  hops: number;
}

export const EventField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const messages: Message[] = Array.from({ length: POOL }, () => ({
      active: false,
      from: 0,
      to: 0,
      t: 0,
      speed: 0,
      hops: 0,
    }));
    const pointer = { x: -1e4, y: -1e4 };
    let layout = WIDE;
    let neighbours: number[][] = [];
    let xs: number[] = [];
    let ys: number[] = [];
    let flash: number[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let untilSpawn = 0;
    let visible = true;

    const send = (from: number, to: number, hops: number) => {
      const message = messages.find((candidate) => !candidate.active);
      if (!message) return;
      const length = Math.hypot(xs[to] - xs[from], ys[to] - ys[from]) || 1;
      message.active = true;
      message.from = from;
      message.to = to;
      message.t = 0;
      message.speed = 130 / length;
      message.hops = hops;
    };

    const pick = (list: number[]) => list[Math.floor(Math.random() * list.length)];

    const spawn = () => {
      const from = Math.floor(Math.random() * layout.nodes.length);
      send(from, pick(neighbours[from]), 3);
    };

    const step = (seconds: number) => {
      untilSpawn -= seconds;
      if (untilSpawn <= 0) {
        untilSpawn = 0.5 + Math.random() * 0.7;
        spawn();
      }
      for (let i = 0; i < flash.length; i++) flash[i] = Math.max(0, flash[i] - seconds * 1.6);
      for (const message of messages) {
        if (!message.active) continue;
        message.t += message.speed * seconds;
        if (message.t < 1) continue;
        message.active = false;
        flash[message.to] = 1;
        if (message.hops > 0 && Math.random() < 0.7) {
          const next = pick(neighbours[message.to]);
          if (next !== message.from) send(message.to, next, message.hops - 1);
        }
      }
    };

    const shape = (i: number) => {
      ctx.beginPath();
      if (layout.nodes[i].round) ctx.arc(xs[i], ys[i], SIZE / 2, 0, Math.PI * 2);
      else ctx.roundRect(xs[i] - SIZE / 2, ys[i] - SIZE / 2, SIZE, SIZE, 6);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = COLORS.stroke;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      for (const [a, b] of layout.edges) {
        ctx.moveTo(xs[a], ys[a]);
        ctx.lineTo(xs[b], ys[b]);
      }
      ctx.stroke();

      ctx.fillStyle = COLORS.accent;
      ctx.strokeStyle = COLORS.accent;
      for (const message of messages) {
        if (!message.active) continue;
        const dx = xs[message.to] - xs[message.from];
        const dy = ys[message.to] - ys[message.from];
        const x = xs[message.from] + dx * message.t;
        const y = ys[message.from] + dy * message.t;
        const tail = Math.min(message.t, 18 / (Math.hypot(dx, dy) || 1));
        ctx.globalAlpha = 0.35;
        ctx.beginPath();
        ctx.moveTo(x - dx * tail, y - dy * tail);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (let i = 0; i < layout.nodes.length; i++) {
        const near = Math.max(0, 1 - Math.hypot(xs[i] - pointer.x, ys[i] - pointer.y) / HOVER_RADIUS);
        const glow = Math.max(flash[i], near * 0.7);
        ctx.globalAlpha = 1;
        ctx.fillStyle = COLORS.bg;
        ctx.strokeStyle = COLORS.stroke;
        shape(i);
        ctx.fill();
        ctx.stroke();
        if (glow > 0) {
          ctx.globalAlpha = glow;
          ctx.strokeStyle = COLORS.accent;
          ctx.stroke();
        }
        const { label } = layout.nodes[i];
        if (label) {
          ctx.globalAlpha = 0.6 + glow * 0.4;
          ctx.fillStyle = COLORS.muted;
          ctx.fillText(label, xs[i], ys[i] + SIZE / 2 + 6);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (time: number) => {
      // Cap the step so a resumed tab does not jump ahead.
      const seconds = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      step(seconds);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    const sync = () => {
      stop();
      if (reduce.matches) {
        for (const message of messages) message.active = false;
        flash.fill(0);
        for (let i = 0; i < layout.edges.length; i += 4) {
          send(layout.edges[i][0], layout.edges[i][1], 0);
        }
        for (const message of messages) message.t = 0.5;
        pointer.x = pointer.y = -1e4;
        draw();
      } else if (visible && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      layout = width < 768 ? NARROW : WIDE;
      neighbours = layout.nodes.map(() => []);
      for (const [a, b] of layout.edges) {
        neighbours[a].push(b);
        neighbours[b].push(a);
      }
      xs = layout.nodes.map((node) => node.x * width);
      ys = layout.nodes.map((node) => node.y * height);
      flash = layout.nodes.map(() => 0);
      for (const message of messages) message.active = false;
      sync();
      if (!reduce.matches) draw();
    };

    const onMove = (event: PointerEvent) => {
      if (reduce.matches) return;
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };

    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
    };

    const onClick = (event: MouseEvent) => {
      if (reduce.matches || (event.target as Element).closest('a, button, h1, p')) return;
      const box = canvas.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      let nearest = 0;
      for (let i = 1; i < xs.length; i++) {
        if (Math.hypot(xs[i] - x, ys[i] - y) < Math.hypot(xs[nearest] - x, ys[nearest] - y)) nearest = i;
      }
      flash[nearest] = 1;
      for (const next of neighbours[nearest]) send(nearest, next, 3);
    };

    // Measure first: the visibility observer may start the loop before the first resize event.
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);
    host.addEventListener('click', onClick);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="size-full" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-bg to-transparent" />
    </div>
  );
};
