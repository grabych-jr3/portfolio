import type { ArchEdge, ArchNode, Project, ProjectImage } from './types';

export const SKILLS: { group: 'languages' | 'frameworks' | 'data' | 'tools'; items: string[] }[] = [
  { group: 'languages', items: ['Java', 'SQL'] },
  {
    group: 'frameworks',
    items: [
      'Spring Boot',
      'Spring Security',
      'Spring MVC',
      'Spring Data JPA',
      'Spring Cloud',
      'Spring AI',
      'Hibernate',
    ],
  },
  { group: 'data', items: ['PostgreSQL', 'MySQL', 'Redis', 'Apache Kafka', 'Liquibase'] },
  { group: 'tools', items: ['Docker', 'GitLab CI/CD', 'Git', 'Maven', 'JUnit 5', 'Mockito', 'JMeter'] },
];

type NodeText = { label: string; description: string };
type LinkKey = 'github' | 'gitlab' | 'live' | 'demo';

interface ProjectBase {
  slug: string;
  title: string;
  stack: string[];
  links: { key: LinkKey; href: string }[];
  nodes: Omit<ArchNode, 'label' | 'description'>[];
  edges: ArchEdge[];
  images: Omit<ProjectImage, 'alt'>[];
  poster?: Omit<ProjectImage, 'alt'>;
  video: string;
}

export interface ProjectText {
  tag: string;
  dates: string;
  summary: string;
  role: string;
  description: string;
  highlights: string[];
  nodes: Record<string, NodeText>;
  /** One per image, in the same order. */
  imageAlts: string[];
  posterAlt?: string;
}

const jobAnalyzer: ProjectBase = {
  slug: 'job-analyzer',
  video: '/projects/job-analyzer.mp4',
  title: 'Job Analyzer',
  stack: [
    'Java',
    'Spring Boot',
    'Apache Kafka',
    'Spring AI',
    'PostgreSQL',
    'Redis',
    'Spring Security',
    'Docker',
    'GitLab CI/CD',
    'Liquibase',
    'Spring Data JPA',
    'Hibernate',
    'Spring MVC',
    'SQL',
    'Maven',
    'JUnit 5',
    'Git',
  ],
  links: [{ key: 'gitlab', href: 'https://gitlab.com/grabych-jr3/job-analyzer' }],
  nodes: [
    { id: 'browser', sub: 'HTML, JavaScript', kind: 'client', x: 10, y: 50 },
    { id: 'api', sub: 'Spring Boot', kind: 'service', x: 33, y: 50 },
    { id: 'postgres', sub: 'PostgreSQL', kind: 'database', x: 33, y: 12 },
    { id: 'redis', sub: 'Redis', kind: 'cache', x: 56, y: 88 },
    { id: 'kafka', sub: 'Apache Kafka', kind: 'broker', x: 57, y: 26 },
    { id: 'search', sub: 'Spring Boot', kind: 'service', x: 84, y: 12 },
    { id: 'analyzer', sub: 'Spring Boot', kind: 'service', x: 84, y: 54 },
    { id: 'gemini', sub: 'Gemini API', kind: 'external', x: 86, y: 90 },
  ],
  edges: [
    { from: 'browser', to: 'api' },
    { from: 'api', to: 'postgres' },
    { from: 'api', to: 'redis' },
    { from: 'api', to: 'kafka', async: true },
    { from: 'kafka', to: 'search', async: true },
    { from: 'search', to: 'kafka', async: true },
    { from: 'kafka', to: 'analyzer', async: true },
    { from: 'analyzer', to: 'kafka', async: true },
    { from: 'kafka', to: 'api', async: true },
    { from: 'analyzer', to: 'gemini' },
    { from: 'search', to: 'redis' },
    { from: 'analyzer', to: 'redis' },
  ],
  images: [
    { src: '/projects/job-analyzer-devices.webp', width: 2000, height: 1250 },
    { src: '/projects/job-analyzer-results-devices.webp', width: 2000, height: 1250 },
  ],
};

const ecommerce: ProjectBase = {
  slug: 'scalable-e-commerce',
  video: '/projects/scalable-e-commerce.mp4',
  title: 'Scalable E-Commerce',
  stack: [
    'Java',
    'Spring Boot',
    'Spring Cloud',
    'PostgreSQL',
    'Redis',
    'Spring Security',
    'Stripe',
    'Docker',
    'Spring Data JPA',
    'Hibernate',
    'Spring MVC',
    'SQL',
    'Maven',
    'JUnit 5',
    'Mockito',
    'JMeter',
    'Git',
  ],
  links: [{ key: 'github', href: 'https://github.com/grabych-jr3/Scalable-E-Commerce' }],
  nodes: [
    { id: 'client', sub: 'REST', kind: 'client', x: 8, y: 50 },
    { id: 'gateway', sub: 'Spring Boot', kind: 'service', x: 28, y: 50 },
    { id: 'user', sub: 'Spring Boot', kind: 'service', x: 52, y: 12 },
    { id: 'cart', sub: 'Spring Boot', kind: 'service', x: 54, y: 48 },
    { id: 'order', sub: 'Spring Boot', kind: 'service', x: 50, y: 88 },
    { id: 'product', sub: 'Spring Boot', kind: 'service', x: 84, y: 8 },
    { id: 'payment', sub: 'Spring Boot', kind: 'service', x: 80, y: 71 },
    { id: 'stripe', sub: 'Stripe API', kind: 'external', x: 88, y: 96 },
  ],
  edges: [
    { from: 'client', to: 'gateway' },
    { from: 'gateway', to: 'user' },
    { from: 'gateway', to: 'product' },
    { from: 'gateway', to: 'cart' },
    { from: 'gateway', to: 'order' },
    { from: 'gateway', to: 'payment' },
    { from: 'user', to: 'cart' },
    { from: 'cart', to: 'product' },
    { from: 'order', to: 'cart' },
    { from: 'payment', to: 'cart' },
    { from: 'payment', to: 'order' },
    { from: 'payment', to: 'product' },
    { from: 'payment', to: 'stripe' },
  ],
  images: [],
  poster: { src: '/projects/scalable-e-commerce-load.webp', width: 1280, height: 800 },
};

const oswoj: ProjectBase = {
  slug: 'oswoj-krakow',
  video: '/projects/oswoj-krakow.mp4',
  title: 'Oswój Kraków',
  stack: ['Next.js', 'TypeScript', 'MapLibre', 'AI SDK', 'Python', 'Vercel', 'Git'],
  links: [
    { key: 'live', href: 'https://oswoj-krakow.vercel.app' },
    { key: 'github', href: 'https://github.com/grabych-jr3/oswoj-krakow' },
  ],
  nodes: [
    { id: 'browser', sub: 'MapLibre', kind: 'client', x: 12, y: 30 },
    { id: 'app', sub: 'Next.js', kind: 'service', x: 44, y: 30 },
    { id: 'models', sub: 'AI SDK', kind: 'external', x: 82, y: 18 },
    { id: 'sources', sub: 'GTFS, OSM', kind: 'external', x: 12, y: 80 },
    { id: 'scripts', sub: 'Python', kind: 'service', x: 44, y: 80 },
    { id: 'data', sub: 'JSON, GeoJSON', kind: 'database', x: 76, y: 66 },
  ],
  edges: [
    { from: 'browser', to: 'app' },
    { from: 'app', to: 'models' },
    { from: 'app', to: 'data' },
    { from: 'sources', to: 'scripts' },
    { from: 'scripts', to: 'data' },
  ],
  images: [
    { src: '/projects/oswoj-krakow-index-devices.webp', width: 2000, height: 1250 },
    { src: '/projects/oswoj-krakow-devices.webp', width: 2000, height: 1250 },
    { src: '/projects/oswoj-krakow-assistant-devices.webp', width: 2000, height: 1250 },
  ],
};

const clearpath: ProjectBase = {
  slug: 'clearpath',
  video: '/projects/clearpath.mp4',
  title: 'ClearPath',
  stack: [
    'Java',
    'Spring Boot',
    'Apache Kafka',
    'PostGIS',
    'Flutter',
    'FastAPI',
    'Spring Security',
    'PostgreSQL',
    'Spring MVC',
    'SQL',
    'Docker',
    'JUnit 5',
    'Mockito',
    'Git',
  ],
  links: [
    { key: 'demo', href: 'https://grabych-jr3.github.io/hackaton-project/' },
    { key: 'github', href: 'https://github.com/grabych-jr3/hackaton-project' },
  ],
  nodes: [
    { id: 'app', sub: 'Flutter', kind: 'client', x: 10, y: 50 },
    { id: 'api', sub: 'Spring Boot', kind: 'service', x: 34, y: 50 },
    { id: 'postgis', sub: 'PostgreSQL, PostGIS', kind: 'database', x: 34, y: 14 },
    { id: 'ors', sub: 'OpenRouteService', kind: 'external', x: 56, y: 84 },
    { id: 'kafka', sub: 'Kafka (Redpanda)', kind: 'broker', x: 60, y: 50 },
    { id: 'vision', sub: 'FastAPI', kind: 'service', x: 84, y: 50 },
    { id: 'gemini', sub: 'Gemini API', kind: 'external', x: 88, y: 16 },
  ],
  edges: [
    { from: 'app', to: 'api' },
    { from: 'api', to: 'postgis' },
    { from: 'api', to: 'ors' },
    { from: 'api', to: 'kafka', async: true },
    { from: 'kafka', to: 'vision', async: true },
    { from: 'vision', to: 'kafka', async: true },
    { from: 'kafka', to: 'api', async: true },
    { from: 'vision', to: 'gemini' },
  ],
  images: [{ src: '/projects/clearpath-devices.webp', width: 2000, height: 1250 }],
};

const BASES = [jobAnalyzer, ecommerce, oswoj, clearpath];

export type ProjectSlug = 'job-analyzer' | 'scalable-e-commerce' | 'oswoj-krakow' | 'clearpath';

export const buildProjects = (
  texts: Record<ProjectSlug, ProjectText>,
  liveLabel: string,
): Project[] =>
  BASES.map(({ slug, title, stack, links, nodes, edges, images, poster, video }) => {
    const text = texts[slug as ProjectSlug];
    const labels: Record<LinkKey, string> = { github: 'GitHub', gitlab: 'GitLab', live: liveLabel, demo: 'Demo' };

    return {
      slug,
      title,
      tag: text.tag,
      dates: text.dates,
      summary: text.summary,
      role: text.role,
      description: text.description,
      highlights: text.highlights,
      stack,
      links: links.map(({ key, href }) => ({ label: labels[key], href })),
      architecture: {
        nodes: nodes.map((node) => ({ ...node, ...text.nodes[node.id] })),
        edges,
      },
      images: images.map((image, index) => ({ ...image, alt: text.imageAlts[index] ?? title })),
      poster: poster && { ...poster, alt: text.posterAlt ?? title },
      video,
    };
  });
