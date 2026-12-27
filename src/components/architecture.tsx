'use client';

import { Database, Globe, Monitor, Server, Waypoints, Zap, type LucideIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import type { ArchEdge, ArchNode, Architecture as ArchitectureData, NodeKind } from '@/content/types';
import { cn } from '@/lib/utils';

// Narrower compact boxes are laid out at this width and scaled down, so labels keep their spacing.
const COMPACT_WIDTH = 420;
const EDGE_GAP = 3;

const KINDS: Record<NodeKind, { icon: LucideIcon; shape: string }> = {
  client: { icon: Monitor, shape: 'rounded-full' },
  service: { icon: Server, shape: 'rounded-lg' },
  broker: { icon: Waypoints, shape: 'rounded-sm border-accent/45' },
  cache: { icon: Zap, shape: 'rounded-lg border-double border-[3px]' },
  database: { icon: Database, shape: 'rounded-[50%/14px]' },
  external: { icon: Globe, shape: 'rounded-lg border-dashed' },
};

interface Size {
  w: number;
  h: number;
}

interface Layout extends Size {
  scale: number;
  nodes: Record<string, Size>;
}

interface Point {
  x: number;
  y: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));

const centre = (node: ArchNode, layout: Layout): Point => {
  const size = layout.nodes[node.id] ?? { w: 0, h: 0 };
  return {
    x: clamp((node.x / 100) * layout.w, size.w / 2 + 1, layout.w - size.w / 2 - 1),
    y: clamp((node.y / 100) * layout.h, size.h / 2 + 1, layout.h - size.h / 2 - 1),
  };
};

// Fraction of the segment that lies inside a node box centred on its end.
const inset = (dx: number, dy: number, size: Size) =>
  Math.min(
    dx ? (size.w / 2 + EDGE_GAP) / Math.abs(dx) : Infinity,
    dy ? (size.h / 2 + EDGE_GAP) / Math.abs(dy) : Infinity,
  );

const segment = (edge: ArchEdge, data: ArchitectureData, layout: Layout) => {
  const from = data.nodes.find((n) => n.id === edge.from);
  const to = data.nodes.find((n) => n.id === edge.to);
  if (!from || !to) return null;
  let a = centre(from, layout);
  let b = centre(to, layout);
  const fromSize = layout.nodes[from.id];
  const toSize = layout.nodes[to.id];
  if (!fromSize || !toSize) return null;

  // Opposite edges between the same pair run side by side.
  if (data.edges.some((e) => e.from === edge.to && e.to === edge.from)) {
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ox = (-(b.y - a.y) / length) * 5;
    const oy = ((b.x - a.x) / length) * 5;
    a = { x: a.x + ox, y: a.y + oy };
    b = { x: b.x + ox, y: b.y + oy };
  }

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const start = inset(dx, dy, fromSize);
  const end = 1 - inset(dx, dy, toSize);
  if (start >= end) return null;
  return {
    x1: a.x + dx * start,
    y1: a.y + dy * start,
    x2: a.x + dx * end,
    y2: a.y + dy * end,
    angle: (Math.atan2(dy, dx) * 180) / Math.PI,
  };
};

interface ArchitectureProps {
  architecture: ArchitectureData;
  compact?: boolean;
  /** Caption shown while no node is selected. */
  hint?: string;
  paused?: boolean;
}

export const Architecture = ({ architecture, compact = false, hint, paused = false }: ArchitectureProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef(new Map<string, HTMLElement>());
  const captionId = useId();
  const reduceMotion = useReducedMotion();
  const [layout, setLayout] = useState<Layout | null>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const width = box.clientWidth;
      const scale = compact ? Math.min(1, width / COMPACT_WIDTH) : 1;
      if (!width || !scale) return;
      const nodes: Record<string, Size> = {};
      nodeRefs.current.forEach((el, id) => {
        nodes[id] = { w: el.offsetWidth, h: el.offsetHeight };
      });
      setLayout({ w: width / scale, h: box.clientHeight / scale, scale, nodes });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    nodeRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [architecture, compact]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (visible && !paused) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [visible, paused, layout, reduceMotion]);

  const active = compact ? null : (hovered ?? pinned);
  const related = new Set<string>();
  if (active) {
    related.add(active);
    for (const edge of architecture.edges) {
      if (edge.from === active) related.add(edge.to);
      if (edge.to === active) related.add(edge.from);
    }
  }
  const activeNode = architecture.nodes.find((n) => n.id === active);

  const diagram = (
    <div ref={boxRef} className={cn('relative w-full', compact ? 'h-full' : 'h-[360px] sm:h-[400px]')}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={
          layout
            ? { width: layout.w, height: layout.h, transform: `scale(${layout.scale})` }
            : { width: '100%', height: '100%', visibility: 'hidden' }
        }
      >
        <svg ref={svgRef} aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
          {layout &&
            architecture.edges.map((edge, index) => {
              const line = segment(edge, architecture, layout);
              if (!line) return null;
              const lit = active !== null && (edge.from === active || edge.to === active);
              const path = `M${line.x1} ${line.y1}L${line.x2} ${line.y2}`;
              const moving = !reduceMotion && (edge.async || index % 3 === 0);
              return (
                <g
                  key={`${edge.from}-${edge.to}`}
                  className={cn(
                    'transition-opacity duration-300',
                    lit ? 'text-accent' : 'text-muted',
                    active && !lit ? 'opacity-15' : 'opacity-100',
                  )}
                >
                  <path
                    d={path}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={lit ? 0.9 : 0.4}
                    strokeWidth={1.25}
                    strokeDasharray={edge.async ? '4 4' : undefined}
                  />
                  <path
                    d="M-5-3.5 0 0-5 3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={lit ? 1 : 0.6}
                    strokeWidth={1.25}
                    transform={`translate(${line.x2} ${line.y2}) rotate(${line.angle})`}
                  />
                  {moving && (
                    <circle r={edge.async ? 2.5 : 1.75} className={edge.async ? 'fill-accent' : 'fill-text'}>
                      <animateMotion
                        path={path}
                        dur={edge.async ? '2.4s' : '4.8s'}
                        begin={`-${(index * 0.7).toFixed(1)}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
        </svg>

        {architecture.nodes.map((node) => {
          const { icon: Icon, shape } = KINDS[node.kind];
          const position = layout && centre(node, layout);
          const Tag = compact ? 'div' : 'button';
          return (
            <Tag
              key={node.id}
              ref={(el: HTMLElement | null) => {
                if (el) nodeRefs.current.set(node.id, el);
                else nodeRefs.current.delete(node.id);
              }}
              {...(!compact && {
                type: 'button' as const,
                'aria-pressed': pinned === node.id,
                'aria-describedby': captionId,
                onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && setHovered(node.id),
                onPointerLeave: () => setHovered(null),
                onFocus: () => setHovered(node.id),
                onBlur: () => setHovered(null),
                onClick: () => {
                  setPinned(pinned === node.id ? null : node.id);
                  setHovered(pinned === node.id ? null : node.id);
                },
              })}
              className={cn(
                'absolute flex w-max -translate-x-1/2 -translate-y-1/2 items-center border border-stroke bg-raised text-left whitespace-nowrap text-text transition-[opacity,border-color] duration-300',
                compact ? 'gap-1 px-2 py-1 text-[11px] leading-4' : 'gap-2 px-3 py-2 text-xs sm:text-[13px]',
                shape,
                active === node.id && 'border-accent',
                active && active !== node.id && related.has(node.id) && 'border-muted',
                active && !related.has(node.id) && 'opacity-35',
              )}
              style={position ? { left: position.x, top: position.y } : { left: `${node.x}%`, top: `${node.y}%` }}
            >
              <Icon aria-hidden="true" className={cn('shrink-0 text-muted', compact ? 'size-3' : 'size-4')} />
              <span className="block">
                <span className="block font-medium">{node.label}</span>
                {!compact && node.sub && <span className="block text-[11px] leading-4 text-muted">{node.sub}</span>}
              </span>
            </Tag>
          );
        })}
      </div>
    </div>
  );

  if (compact) {
    return (
      <div aria-hidden="true" className="pointer-events-none size-full">
        {diagram}
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto overscroll-x-contain rounded-2xl border border-stroke bg-bg">
        <div className="min-w-[600px] p-4 sm:min-w-0">{diagram}</div>
      </div>
      <p
        id={captionId}
        aria-live="polite"
        className="mt-3 h-20 overflow-y-auto text-sm leading-5 text-muted sm:h-12"
      >
        {activeNode ? (
          <>
            <span className="font-medium text-text">{activeNode.label}. </span>
            {activeNode.description}
          </>
        ) : (
          hint
        )}
      </p>
    </div>
  );
};
