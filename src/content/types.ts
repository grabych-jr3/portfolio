export const LOCALES = ['en', 'pl'] as const;
export type Locale = (typeof LOCALES)[number];

export type NodeKind = 'client' | 'service' | 'broker' | 'cache' | 'database' | 'external';

export interface ArchNode {
  id: string;
  label: string;
  /** Technology the part is built with, e.g. "Spring Boot". The label holds its name. */
  sub: string;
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

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  /** Short badge, e.g. "Open Data App 2026 finalist". */
  tag: string;
  dates: string;
  /** One or two sentences for the card. */
  summary: string;
  role: string;
  /** Two or three sentences for the dialog. */
  description: string;
  highlights: string[];
  /** Names must match `SKILLS` where the technology is listed there, so skills can filter projects. */
  stack: string[];
  links: ProjectLink[];
  /** Dialog gallery, can be empty. The first image is the card cover unless there is a `poster`. */
  images: ProjectImage[];
  /** Card cover for a project without gallery images. */
  poster?: ProjectImage;
  /** Short silent loop that plays over the cover while the card is on screen. */
  video: string;
  architecture: Architecture;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    home: string;
    skills: string;
    work: string;
    contact: string;
    language: string;
    theme: string;
    skip: string;
  };
  hero: {
    greeting: string;
    lead: string;
    cv: string;
    copy: string;
    copied: string;
    card: { role: string; bio: string; contact: string; photoAlt: string };
  };
  about: { title: string; paragraphs: string[]; education: { school: string; degree: string; note: string } };
  skills: {
    title: string;
    /** Tells the visitor that a skill filters the projects below. */
    hint: string;
    clear: string;
    /** Contains `{count}` and `{skill}`. */
    result: string;
    none: string;
  };
  work: {
    badge: string;
    title: string;
    subtext: string;
    open: string;
    close: string;
    previous: string;
    next: string;
    roleLabel: string;
    highlightsLabel: string;
    stackLabel: string;
    architectureLabel: string;
    architectureHint: string;
    projects: Project[];
  };
  contact: { badge: string; title: string; text: string; write: string };
}
