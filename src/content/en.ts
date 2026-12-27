import { buildProjects } from './shared';
import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Vladyslav Hrabovskyi | Java Backend Developer in Kraków',
    description:
      'Java backend developer in Kraków working with Spring Boot and Apache Kafka. Open to an internship or junior role. Projects with architecture diagrams.',
  },
  nav: {
    home: 'Home',
    skills: 'Skills',
    work: 'Projects',
    contact: 'Contact',
    language: 'Language',
    theme: 'Toggle theme',
    skip: 'Skip to content',
  },
  hero: {
    greeting: "Hi, I'm Vlad",
    lead: 'Java backend developer in Kraków building Spring Boot and Apache Kafka microservices. Open to an internship or a junior role.',
    cv: 'Download CV',
    copy: 'Copy email',
    copied: 'Email copied',
    card: {
      role: 'Java Backend Developer',
      bio: 'Computer Science student at UKEN who builds backends.',
      contact: 'Contact me',
      photoAlt: 'Portrait of Vladyslav Hrabovskyi',
    },
  },
  about: {
    title: 'About',
    paragraphs: [
      'I focus on event-driven microservices with Java, Spring Boot and Apache Kafka, and build backend systems end to end: architecture, databases, APIs, third-party integrations and features based on LLMs.',
      "As Team Lead, I planned and coordinated the work that took our team from idea to the final of the City of Kraków's Open Data App 2026.",
      'I speak Polish (C1), English (B2), Ukrainian (native) and Russian (C2).',
    ],
    education: {
      school: 'UKEN (University of the National Education Commission, Krakow)',
      degree: 'BSc in Computer Science',
      note: 'Oct 2024 - Present, 3rd year',
    },
  },
  skills: {
    title: 'Skills',
    hint: 'Pick a skill to see the projects that use it.',
    clear: 'Show all',
    result: 'Projects using {skill}: {count}',
    none: 'None of the projects shown here uses this one.',
  },
  work: {
    badge: 'Projects',
    title: 'Selected projects',
    subtext: 'Open a project for screenshots, technical details and links.',
    open: 'View details',
    close: 'Close',
    previous: 'Previous image',
    next: 'Next image',
    roleLabel: 'Role',
    highlightsLabel: 'Engineering highlights',
    stackLabel: 'Stack',
    architectureLabel: 'Architecture',
    architectureHint: 'Hover over a part, or tap it, to see what it does.',
    projects: buildProjects(
      {
        'job-analyzer': {
          tag: 'Event-driven microservices',
          dates: 'Aug 2026 - Dec 2026',
          summary: 'Upload a CV and get job offers from three Polish job boards, each scored against it.',
          role: 'Solo project',
          description:
            'You upload a PDF CV. The system searches JustJoin IT, BulldogJob and Pracuj.pl, and Google Gemini scores each offer from 0 to 100% with reasons. Results appear live as they arrive.',
          highlights: [
            'Three services talk through Kafka, with retry and dead letter topics on every consumer.',
            'Scrapers run on Java 21 virtual threads. The analyzer scores offers in batches of up to 20.',
            'JWT auth and per-user rate limits by subscription tier, using Bucket4j on Redis.',
            'GitLab CI/CD runs tests, builds Docker images and has a manual production deploy.',
          ],
          imageAlts: [
            'Job Analyzer landing page: a headline about matching a resume to tech jobs, next to a sample list of three offers scored 92, 74 and 58.',
            'Job Analyzer results with demo data: offers scored 92% and 81% against the uploaded CV, each with a short explanation.',
          ],
          nodes: {
            browser: { label: 'Web client', description: 'Uploads the CV and receives results as a live stream.' },
            api: { label: 'job-api-service', description: 'REST and SSE, JWT auth, rate limits, search history and application tracker.' },
            postgres: { label: 'Database', description: 'Stores accounts, search history and the application tracker.' },
            redis: { label: 'Cache', description: 'Shared by all three services: CV files, candidate profiles, scraped offers, results and rate limits.' },
            kafka: { label: 'Message broker', description: 'Topics tasks-topic, found-offers-topic and completed-offers-topic link the services.' },
            search: { label: 'search-service', description: 'Scrapes JustJoin IT, BulldogJob and Pracuj.pl in parallel on Java 21 virtual threads.' },
            analyzer: { label: 'analyzer-service', description: 'Reads the CV with PDFBox and scores offers in batches through Spring AI.' },
            gemini: { label: 'LLM', description: 'Returns a match score and the reasons for it.' },
          },
        },
        'scalable-e-commerce': {
          tag: 'roadmap.sh brief',
          dates: 'May 2026 - Jul 2026',
          summary: 'An online shop backend made of seven Spring services, with Stripe payments.',
          role: 'Solo project',
          description:
            'A shop backend based on a roadmap.sh brief: API Gateway, Eureka registry, and user, product, cart, order and payment services. Each business service has its own PostgreSQL database, and services call each other synchronously with OpenFeign.',
          highlights: [
            'No overselling under 600 concurrent requests: stock is reserved with a pessimistic lock.',
            'A job runs every 30 seconds and returns stock from expired reservations.',
            'Stripe Checkout with signed webhooks. Payment providers sit behind a strategy interface.',
            'JWT security, and Redis caching for products.',
            '26 test classes, including @WebMvcTest and @DataJpaTest.',
          ],
          imageAlts: [
            'Load test result: 600 concurrent requests for 100 items in stock, 100 reserved, 500 rejected, none oversold.',
            'Java code of ProductRepository: a lookup with a pessimistic write lock and a query that returns stock from expired reservations.',
          ],
          nodes: {
            client: { label: 'API client', description: 'Sends every request through the gateway.' },
            gateway: { label: 'api-gateway', description: 'Checks access and routes each request with Spring Cloud Gateway.' },
            user: { label: 'user-service', description: 'Customer accounts and login, with its own PostgreSQL database.' },
            cart: { label: 'cart-service', description: 'Shopping carts in its own PostgreSQL database. Asks product-service about items.' },
            order: { label: 'order-service', description: 'Creates orders from the cart contents, with its own PostgreSQL database.' },
            product: { label: 'product-service', description: 'Catalogue and stock reservations in PostgreSQL, with a Redis cache.' },
            payment: { label: 'payment-service', description: 'Starts Stripe Checkout and handles signed webhooks, with its own PostgreSQL database.' },
            stripe: { label: 'Payment provider', description: 'Hosted checkout page and payment webhooks.' },
          },
        },
        'oswoj-krakow': {
          tag: 'Open Data App 2026 finalist',
          dates: 'Oct 2026 - Nov 2026',
          summary: 'An assistant and a map for new Kraków residents, in Polish, Ukrainian and English.',
          role: 'Team Lead in a team of 3. I owned the Next.js app foundation, CI, the assistant chat and the "15-minute Kraków" map view.',
          description:
            'The assistant answers only from official city service cards and links to its sources. The map gives any address a 15-minute index from 0 to 100, based on GTFS and OpenStreetMap data.',
          highlights: [
            '639 official service cards indexed, each answer linked to its source.',
            '98% on a 60-question evaluation in three languages.',
            'A fallback chain of model providers.',
            'No database: Python scripts prepare static JSON and GeoJSON files.',
          ],
          imageAlts: [
            'Oswój Kraków map of the city coloured by the 15-minute index, with the layers panel and the assistant chat on the right.',
            'Oswój Kraków 15-minute area around one address, with an index of 67, nearby nurseries and preschools, and the assistant chat.',
            'Oswój Kraków assistant answering about getting a PESEL number, with the deadline and required documents from an official service card.',
          ],
          nodes: {
            browser: { label: 'Web client', description: 'Chat and map in Polish, Ukrainian or English.' },
            app: { label: 'Web app', description: 'Assistant chat and map view in one Next.js app.' },
            models: { label: 'LLM providers', description: 'Used in a fallback chain to write answers from the service cards.' },
            sources: { label: 'Open data', description: 'City service cards, GTFS timetables and OpenStreetMap.' },
            scripts: { label: 'Data scripts', description: 'Turn the open data into static files.' },
            data: { label: 'Static files', description: 'The app reads these files. There is no database.' },
          },
        },
        clearpath: {
          tag: 'HackYeah 2026',
          dates: 'Oct 2026',
          summary: 'An accessibility and crowd map of Kraków for wheelchair and stroller users.',
          role: 'Team project',
          description:
            'A hackathon prototype. A creature-catching game motivates people to report barriers, and photo reports are checked by a separate vision service.',
          highlights: [
            'Java 21 and Spring Boot API with JWT, Flyway and PostGIS.',
            'Photo reports go through Kafka topics photo.submitted and photo.analyzed.',
            'Routes come from OpenRouteService. Crowd estimates use OpenStreetMap and GTFS.',
          ],
          imageAlts: [
            'Three ClearPath phone screens: a map with places, accessibility details for Wawel Castle and a scanner that shows a dragon creature.',
          ],
          nodes: {
            app: { label: 'Mobile app', description: 'Android and web app with the map and the game.' },
            api: { label: 'central-api', description: 'REST API with JWT auth and Flyway migrations.' },
            postgis: { label: 'Database', description: 'Places and reports with their coordinates.' },
            ors: { label: 'Routing', description: 'Calculates wheelchair-friendly routes.' },
            kafka: { label: 'Message broker', description: 'Carries photo.submitted and photo.analyzed events.' },
            vision: { label: 'vision-service', description: 'Analyzes photo reports with OpenCV and Gemini.' },
            gemini: { label: 'LLM', description: 'Helps vision-service judge a photo.' },
          },
        },
      },
      'Live site',
    ),
  },
  contact: {
    badge: 'Contact',
    title: 'Get in touch',
    text: 'Write to me by email or on LinkedIn about an internship or a junior backend role.',
    write: 'Write an email',
  },
};
