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
      'I am a third-year Computer Science student, focused on backend development.',
      'I like working out how services talk to each other and what happens when one of them fails.',
    ],
    education: {
      school: 'UKEN (University of the National Education Commission, Krakow)',
      degree: 'Computer Science',
      note: '3rd year',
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
    architectureHint: 'Select a part to see what it does.',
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
            'Job Analyzer search form with technology, experience level and work mode choices and a PDF resume upload, next to an empty live results panel.',
          ],
          nodes: {
            browser: { label: 'Browser', description: 'Uploads the CV and receives results as a live stream.' },
            api: { label: 'job-api', description: 'REST and SSE, JWT auth, rate limits, search history and application tracker.' },
            postgres: { label: 'Database', description: 'Stores search history and the application tracker.' },
            redis: { label: 'Redis', description: 'Holds CV bytes, the profile cache, SSE pub/sub and rate limit buckets.' },
            kafka: { label: 'Kafka', description: 'Topics tasks-topic, found-offers-topic and completed-offers-topic link the services.' },
            search: { label: 'search', description: 'Scrapes JustJoin IT, BulldogJob and Pracuj.pl on virtual threads.' },
            analyzer: { label: 'analyzer', description: 'Reads the CV with PDFBox and scores offers through Spring AI.' },
            gemini: { label: 'Gemini', description: 'Returns a match score and the reasons for it.' },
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
            'Stock is reserved with a pessimistic lock. A job runs every 30 seconds and returns stock from expired reservations.',
            'Stripe Checkout with signed webhooks. Payment providers sit behind a strategy interface.',
            'JWT security, and Redis caching for products.',
            '26 test classes, including @WebMvcTest and @DataJpaTest.',
          ],
          imageAlts: [
            'Java code of ProductRepository: a lookup with a pessimistic write lock and a query that returns stock from expired reservations.',
          ],
          nodes: {
            client: { label: 'Client', description: 'Sends every request through the gateway.' },
            gateway: { label: 'Gateway', description: 'Spring Cloud Gateway routes each request to the right service.' },
            user: { label: 'user', description: 'Customer accounts, with its own database.' },
            cart: { label: 'cart', description: 'Shopping carts. Asks the product service about items.' },
            order: { label: 'order', description: 'Creates orders from the cart contents.' },
            product: { label: 'product', description: 'Catalogue and stock reservations, with a Redis cache.' },
            payment: { label: 'payment', description: 'Starts Stripe Checkout and handles signed webhooks.' },
            stripe: { label: 'Stripe', description: 'Hosted checkout page and payment webhooks.' },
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
            browser: { label: 'Browser', description: 'Chat and map in Polish, Ukrainian or English.' },
            app: { label: 'Web app', description: 'Next.js app with the assistant chat and the map view.' },
            models: { label: 'Model providers', description: 'Used in a fallback chain to write answers from the service cards.' },
            sources: { label: 'Open data', description: 'City service cards, GTFS timetables and OpenStreetMap.' },
            scripts: { label: 'Data scripts', description: 'Python scripts that turn the sources into static files.' },
            data: { label: 'Static files', description: 'JSON and GeoJSON that the app reads. There is no database.' },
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
            app: { label: 'Mobile app', description: 'Flutter app for Android and web, with the map and the game.' },
            api: { label: 'central-api', description: 'Spring Boot REST API with JWT auth and Flyway migrations.' },
            postgis: { label: 'Database', description: 'PostgreSQL with PostGIS for places and reports.' },
            ors: { label: 'ORS', description: 'OpenRouteService calculates the routes.' },
            kafka: { label: 'Kafka', description: 'Carries photo.submitted and photo.analyzed events.' },
            vision: { label: 'vision', description: 'Python service that analyzes photos with OpenCV and Gemini.' },
            gemini: { label: 'Gemini', description: 'Helps the vision service judge a photo.' },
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
