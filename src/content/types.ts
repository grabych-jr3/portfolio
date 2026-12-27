export const LOCALES = ['en', 'pl'] as const;
export type Locale = (typeof LOCALES)[number];

export type NodeKind = 'client' | 'service' | 'broker' | 'cache' | 'database' | 'external';

export interface ArchNode {
  id: string;
  label: string;
  /** Short technology line, e.g. "Spring Boot". */
  sub?: string;
  kind: NodeKind;
  /** Position of the node centre in percent (0-100) of the diagram box. */
  x: number;
  y: number;
  /** One sentence shown when the node is hovered, focused or tapped. */
  description: string;
}

export interface ArchEdge {
  from: string;
  to: string;
  /** Dashed line with moving messages when true, plain request line otherwise. */
  async?: boolean;
}

export interface Architecture {
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Short label above the title, e.g. "Open Data App 2026 finalist". */
  tag: string;
  /** One sentence for the card. */
  summary: string;
  role: string;
  /** Two or three sentences for the dialog. */
  description: string;
  /** Three or four engineering points. */
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  architecture: Architecture;
  image?: { src: string; alt: string; width: number; height: number };
}

export interface Content {
  meta: { title: string; description: string };
  nav: { home: string; work: string; about: string; contact: string; language: string };
  hero: {
    eyebrow: string;
    name: string;
    /** Sentence split around the cycling word: `${rolePrefix} ${roles[i]} ${roleSuffix}`. */
    rolePrefix: string;
    roles: string[];
    roleSuffix: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
  };
  work: {
    eyebrow: string;
    lead: string;
    accent: string;
    subtext: string;
    open: string;
    close: string;
    roleLabel: string;
    highlightsLabel: string;
    stackLabel: string;
    architectureLabel: string;
    architectureHint: string;
    projects: Project[];
  };
  about: {
    eyebrow: string;
    lead: string;
    accent: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    stackGroups: { label: string; items: string[] }[];
    card: { role: string; bio: string; contact: string; photoAlt: string };
  };
  contact: {
    eyebrow: string;
    lead: string;
    accent: string;
    copy: string;
    copied: string;
    cv: string;
    availability: string;
  };
}
