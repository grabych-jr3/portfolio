'use client';

import { Database, Globe, Monitor, Server, Waypoints, Zap, type LucideIcon } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useId, useLayoutEffect, useRef, useState } from 'react';

import type { ArchEdge, ArchNode, Architecture as ArchitectureData, NodeKind } from '@/content/types';
import { cn } from '@/lib/utils';

const EDGE_GAP = 3;

const KINDS: Record<NodeKind, { icon: LucideIcon; shape: string }> = {
  client: { icon: Monitor, shape: 'rounded-full' },
  service: { icon: Server, shape: 'rounded-lg' },
  broker: { icon: Waypoints, shape: 'rounded-sm border-ring' },
  cache: { icon: Zap, shape: 'rounded-lg border-double border-[3px]' },
  database: { icon: Database, shape: 'rounded-[50%/14px]' },
  external: { icon: Globe, shape: 'rounded-lg border-dashed' },
};

interface Size {
  w: number;
  h: number;
}

interface Layout extends Size {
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

interface Link extends ArchEdge {
  both: boolean;
}

const toLinks = (edges: ArchEdge[]) => {
  const links = new Map<string, Link>();
  for (const edge of edges) {
    const key = [edge.from, edge.to].sort().join(':');
    const link = links.get(key);
    if (!link) links.set(key, { ...edge, both: false });
    else {
      if (link.from !== edge.from) link.both = true;
      if (edge.async) link.async = true;
    }
  }
  return [...links.values()];
};

const segment = (edge: ArchEdge, data: ArchitectureData, layout: Layout) => {
  const from = data.nodes.find((n) => n.id === edge.from);
  const to = data.nodes.find((n) => n.id === edge.to);
  if (!from || !to) return null;
  const a = centre(from, layout);
  const b = centre(to, layout);
  const fromSize = layout.nodes[from.id];
  const toSize = layout.nodes[to.id];
  if (!fromSize || !toSize) return null;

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

const ARROW = 'M-6-4 0 0-6 4';

interface ArchitectureProps {
  architecture: ArchitectureData;
  /** Caption shown while no node is hovered or pinned. */
  hint?: string;
}

export const Architecture = ({ architecture, hint }: ArchitectureProps) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<string, HTMLElement>());
  const captionId = useId();
  const [layout, setLayout] = useState<Layout | null>(null);
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const selected = hovered ?? pinned;

  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      if (!box.clientWidth) return;
      const nodes: Record<string, Size> = {};
      nodeRefs.current.forEach((el, id) => {
        nodes[id] = { w: el.offsetWidth, h: el.offsetHeight };
      });
      setLayout({ w: box.clientWidth, h: box.clientHeight, nodes });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    nodeRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [architecture]);

  const related = new Set<string>();
  if (selected) {
    related.add(selected);
    for (const edge of architecture.edges) {
      if (edge.from === selected) related.add(edge.to);
      if (edge.to === selected) related.add(edge.from);
    }
  }
  const selectedNode = architecture.nodes.find((n) => n.id === selected);

  return (
    <div data-architecture="">
      <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-border bg-background">
        <div className="min-w-[740px] p-4 sm:min-w-0">
          <div ref={boxRef} className="relative h-[360px] w-full sm:h-[400px]">
            <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
              {layout &&
                toLinks(architecture.edges).map((link, index) => {
                  const line = segment(link, architecture, layout);
                  if (!line) return null;
                  const lit = selected !== null && (link.from === selected || link.to === selected);
                  return (
                    <g
                      key={`${link.from}-${link.to}`}
                      fill="none"
                      stroke="currentColor"
                      className={cn(
                        'transition-opacity duration-300',
                        lit ? 'text-foreground' : 'text-muted-foreground',
                        selected && !lit ? 'opacity-15' : 'opacity-70',
                        lit && 'opacity-100',
                      )}
                    >
                      <path
                        d={`M${line.x1} ${line.y1}L${line.x2} ${line.y2}`}
                        strokeWidth={lit ? 1.5 : 1}
                        strokeDasharray={link.async ? '4 4' : undefined}
                      >
                        {link.async && !link.both && !reduceMotion && (
                          <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.6s" repeatCount="indefinite" />
                        )}
                      </path>
                      <path d={ARROW} transform={`translate(${line.x2} ${line.y2}) rotate(${line.angle})`} />
                      {!reduceMotion &&
                        (link.both ? [false, true] : [false]).map((back) => (
                          <circle key={String(back)} r={link.async ? 2.5 : 2} fill="currentColor" stroke="none">
                            <animateMotion
                              path={
                                back
                                  ? `M${line.x2} ${line.y2}L${line.x1} ${line.y1}`
                                  : `M${line.x1} ${line.y1}L${line.x2} ${line.y2}`
                              }
                              dur={link.async ? '2.4s' : '3.2s'}
                              // Negative offsets keep the links out of step with each other.
                              begin={`-${(index * 0.7 + (back ? 1.2 : 0)).toFixed(1)}s`}
                              repeatCount="indefinite"
                            />
                          </circle>
                        ))}
                      {link.both && (
                        <path d={ARROW} transform={`translate(${line.x1} ${line.y1}) rotate(${line.angle + 180})`} />
                      )}
                    </g>
                  );
                })}
            </svg>

            {architecture.nodes.map((node) => {
              const { icon: Icon, shape } = KINDS[node.kind];
              const position = layout && centre(node, layout);
              return (
                <button
                  key={node.id}
                  type="button"
                  ref={(el) => {
                    if (el) nodeRefs.current.set(node.id, el);
                    else nodeRefs.current.delete(node.id);
                  }}
                  aria-pressed={pinned === node.id}
                  aria-describedby={captionId}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(node.id)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHovered(node.id)}
                  onBlur={() => setHovered(null)}
                  onClick={(e) => {
                    // A mouse already shows the details on hover. Touch and keyboard toggle them.
                    if ((e.nativeEvent as PointerEvent).pointerType === 'mouse') return;
                    setPinned(pinned === node.id ? null : node.id);
                  }}
                  className={cn(
                    'absolute flex w-max -translate-x-1/2 -translate-y-1/2 items-center gap-2 border border-foreground/25 bg-card px-3 py-2 text-left text-xs whitespace-nowrap transition-[opacity,border-color] duration-300 hover:border-foreground sm:text-[13px]',
                    shape,
                    selected === node.id && 'border-foreground bg-muted',
                    selected && selected !== node.id && related.has(node.id) && 'border-ring',
                    selected && !related.has(node.id) && 'opacity-35',
                  )}
                  style={position ? { left: position.x, top: position.y } : { left: `${node.x}%`, top: `${node.y}%` }}
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                  <span className="block">
                    <span className="block font-medium">{node.label}</span>
                    <span className="block text-[11px] leading-4 text-muted-foreground">{node.sub}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p
        id={captionId}
        aria-live="polite"
        className="mt-3 h-20 overflow-y-auto text-sm leading-5 text-muted-foreground sm:h-12"
      >
        {selectedNode ? (
          <>
            <span className="font-medium text-foreground">{selectedNode.label}. </span>
            {selectedNode.description}
          </>
        ) : (
          hint
        )}
      </p>
    </div>
  );
};
