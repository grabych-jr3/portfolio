import type { ArchEdge, ArchNode, Project } from './types';

export const MAIN_STACK = [
  'Java',
  'Spring Boot',
  'Spring Security',
  'Spring Cloud',
  'Spring AI',
  'Hibernate',
  'Apache Kafka',
  'PostgreSQL',
  'Redis',
  'Liquibase',
  'Docker',
  'GitLab CI/CD',
  'Maven',
  'JUnit 5',
  'Mockito',
];

export const STACK_ITEMS = {
  languages: ['Java 17/21/25', 'SQL'],
  frameworks: [
    'Spring Boot',
    'Spring Security',
    'Spring MVC',
    'Spring Data JPA',
    'Spring Cloud',
    'Spring AI',
    'Hibernate',
  ],
  data: ['PostgreSQL', 'MySQL', 'Redis', 'Apache Kafka', 'Liquibase'],
  tools: ['Docker', 'Docker Compose', 'Git', 'GitLab CI/CD', 'Maven'],
  testing: ['JUnit 5', 'Mockito', 'JMeter'],
};

type NodeText = { label: string; description: string };
type LinkKey = 'github' | 'gitlab' | 'live';

interface ProjectBase {
  slug: string;
  title: string;
  stack: string[];
  links: { key: LinkKey; href: string }[];
  nodes: Omit<ArchNode, 'label' | 'description'>[];
  edges: ArchEdge[];
  image?: Omit<NonNullable<Project['image']>, 'alt'>;
}

export interface ProjectText {
  tag: string;
  summary: string;
  role: string;
  description: string;
  highlights: string[];
  nodes: Record<string, NodeText>;
  imageAlt?: string;
}

const jobAnalyzer: ProjectBase = {
  slug: 'job-analyzer',
  title: 'Job Analyzer',
  stack: [
    'Java 21',
    'Spring Boot 4',
    'Spring AI',
    'Kafka',
    'Redis',
    'PostgreSQL',
    'Liquibase',
    'Docker',
    'GitLab CI',
  ],
  links: [{ key: 'gitlab', href: 'https://gitlab.com/grabych-jr3/job-analyzer' }],
  nodes: [
    { id: 'browser', kind: 'client', x: 10, y: 50 },
    { id: 'api', sub: 'Spring Boot', kind: 'service', x: 32, y: 50 },
    { id: 'postgres', sub: 'PostgreSQL', kind: 'database', x: 32, y: 14 },
    { id: 'redis', kind: 'cache', x: 32, y: 86 },
    { id: 'kafka', kind: 'broker', x: 56, y: 50 },
    { id: 'search', sub: 'Java 21', kind: 'service', x: 78, y: 18 },
    { id: 'analyzer', sub: 'Spring AI', kind: 'service', x: 74, y: 68 },
    { id: 'gemini', sub: 'Gemini API', kind: 'external', x: 90, y: 88 },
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
  ],
};

const ecommerce: ProjectBase = {
  slug: 'scalable-e-commerce',
  title: 'Scalable E-Commerce',
  stack: [
    'Java 21',
    'Spring Boot',
    'Spring Cloud',
    'Spring Security',
    'PostgreSQL',
    'Redis',
    'Stripe',
    'Docker Compose',
  ],
  links: [{ key: 'github', href: 'https://github.com/grabych-jr3/Scalable-E-Commerce' }],
  nodes: [
    { id: 'client', kind: 'client', x: 10, y: 50 },
    { id: 'gateway', sub: 'Spring Cloud', kind: 'service', x: 32, y: 50 },
    { id: 'user', sub: 'PostgreSQL', kind: 'service', x: 52, y: 12 },
    { id: 'cart', sub: 'PostgreSQL', kind: 'service', x: 52, y: 46 },
    { id: 'order', sub: 'PostgreSQL', kind: 'service', x: 50, y: 80 },
    { id: 'product', sub: 'PostgreSQL, Redis', kind: 'service', x: 82, y: 14 },
    { id: 'payment', sub: 'PostgreSQL', kind: 'service', x: 74, y: 64 },
    { id: 'stripe', sub: 'Checkout', kind: 'external', x: 90, y: 88 },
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
};

const oswoj: ProjectBase = {
  slug: 'oswoj-krakow',
  title: 'Oswój Kraków',
  stack: ['Next.js', 'TypeScript', 'MapLibre', 'AI SDK', 'Python', 'Vercel'],
  links: [
    { key: 'live', href: 'https://oswoj-krakow.vercel.app' },
    { key: 'github', href: 'https://github.com/grabych-jr3/oswoj-krakow' },
  ],
  nodes: [
    { id: 'browser', sub: 'MapLibre', kind: 'client', x: 12, y: 30 },
    { id: 'app', sub: 'Next.js, AI SDK', kind: 'service', x: 44, y: 30 },
    { id: 'models', kind: 'external', x: 82, y: 18 },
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
  image: { src: '/projects/oswoj-krakow.webp', width: 1600, height: 1000 },
};

const clearpath: ProjectBase = {
  slug: 'clearpath',
  title: 'ClearPath',
  stack: ['Java 21', 'Spring Boot', 'Kafka', 'PostGIS', 'Flutter', 'FastAPI', 'Docker Compose'],
  links: [{ key: 'github', href: 'https://github.com/grabych-jr3/hackaton-project' }],
  nodes: [
    { id: 'app', sub: 'Flutter', kind: 'client', x: 10, y: 50 },
    { id: 'api', sub: 'Spring Boot', kind: 'service', x: 34, y: 50 },
    { id: 'postgis', sub: 'PostGIS', kind: 'database', x: 34, y: 14 },
    { id: 'ors', kind: 'external', x: 56, y: 84 },
    { id: 'kafka', sub: 'Redpanda', kind: 'broker', x: 60, y: 50 },
    { id: 'vision', sub: 'FastAPI, OpenCV', kind: 'service', x: 84, y: 50 },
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
};

const BASES = [jobAnalyzer, ecommerce, oswoj, clearpath];

export type ProjectSlug = 'job-analyzer' | 'scalable-e-commerce' | 'oswoj-krakow' | 'clearpath';

export const buildProjects = (
  texts: Record<ProjectSlug, ProjectText>,
  liveLabel: string,
): Project[] =>
  BASES.map(({ slug, title, stack, links, nodes, edges, image }) => {
    const text = texts[slug as ProjectSlug];
    const labels: Record<LinkKey, string> = { github: 'GitHub', gitlab: 'GitLab', live: liveLabel };

    return {
      slug,
      title,
      tag: text.tag,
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
      image: image && { ...image, alt: text.imageAlt ?? title },
    };
  });
