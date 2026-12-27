import { buildProjects, STACK_ITEMS } from './shared';
import type { Content } from './types';

export const pl: Content = {
  meta: {
    title: 'Vladyslav Hrabovskyi | Java Backend Developer, Kraków',
    description:
      'Java backend developer z Krakowa: Spring Boot i Apache Kafka. Szukam stażu lub stanowiska junior. Projekty ze schematami architektury.',
  },
  nav: { home: 'Start', work: 'Projekty', about: 'O mnie', contact: 'Kontakt', language: 'Język' },
  hero: {
    eyebrow: 'Szukam stażu lub stanowiska junior',
    name: 'Vladyslav Hrabovskyi',
    rolePrefix: 'Jestem',
    roles: [
      'backend developerem Java',
      'developerem Spring Boot',
      'twórcą mikroserwisów',
      'studentem informatyki',
    ],
    roleSuffix: 'z Krakowa.',
    lead: 'Buduję usługi backendowe w Javie, Spring Boot i Apache Kafka. Szukam stażu lub stanowiska junior w backendzie.',
    primaryCta: 'Zobacz projekty',
    secondaryCta: 'Napisz do mnie',
  },
  work: {
    eyebrow: 'Projekty własne i zespołowe',
    lead: 'Wybrane',
    accent: 'projekty',
    subtext: 'Otwórz projekt i zobacz, jak komunikują się jego elementy.',
    open: 'Szczegóły',
    close: 'Zamknij',
    roleLabel: 'Rola',
    highlightsLabel: 'Rozwiązania techniczne',
    stackLabel: 'Stack',
    architectureLabel: 'Architektura',
    architectureHint: 'Najedź, ustaw fokus lub dotknij węzła, aby zobaczyć, co robi.',
    projects: buildProjects(
      {
        'job-analyzer': {
          tag: 'Mikroserwisy i Kafka',
          summary: 'Wgrywasz CV i dostajesz oferty z trzech polskich portali pracy, każdą z oceną dopasowania.',
          role: 'Projekt solo',
          description:
            'Wgrywasz CV w PDF. System przeszukuje JustJoin IT, BulldogJob i Pracuj.pl, a Google Gemini ocenia każdą ofertę w skali 0-100% i uzasadnia ocenę. Wyniki pojawiają się na żywo.',
          highlights: [
            'Trzy serwisy komunikują się przez Kafkę, każdy consumer ma retry topics i dead letter topics.',
            'Scrapery działają na wirtualnych wątkach Javy 21. Analyzer ocenia oferty w paczkach do 20 sztuk.',
            'Uwierzytelnianie JWT i limity zapytań na użytkownika zależne od planu, na Bucket4j i Redis.',
            'GitLab CI/CD uruchamia testy, buduje obrazy Docker i pozwala ręcznie wdrożyć produkcję.',
          ],
          nodes: {
            browser: { label: 'Klient', description: 'Wysyła CV i odbiera wyniki jako strumień na żywo.' },
            api: { label: 'job-api', description: 'REST i SSE, JWT, limity zapytań, historia wyszukiwań i tracker aplikacji.' },
            postgres: { label: 'Baza danych', description: 'Przechowuje historię wyszukiwań i tracker aplikacji.' },
            redis: { label: 'Redis', description: 'Trzyma pliki CV, cache profilu, pub/sub dla SSE i liczniki limitów.' },
            kafka: { label: 'Kafka', description: 'Topiki tasks-topic, found-offers-topic i completed-offers-topic łączą serwisy.' },
            search: { label: 'search', description: 'Scrapuje JustJoin IT, BulldogJob i Pracuj.pl na wirtualnych wątkach.' },
            analyzer: { label: 'analyzer', description: 'Czyta CV przez PDFBox i ocenia oferty przez Spring AI.' },
            gemini: { label: 'Gemini', description: 'Zwraca ocenę dopasowania wraz z uzasadnieniem.' },
          },
        },
        'scalable-e-commerce': {
          tag: 'Zadanie z roadmap.sh',
          summary: 'Backend sklepu internetowego z siedmiu serwisów Spring, z płatnościami Stripe.',
          role: 'Projekt solo',
          description:
            'Backend sklepu na podstawie zadania z roadmap.sh: API Gateway, rejestr Eureka oraz serwisy user, product, cart, order i payment. Każdy serwis biznesowy ma własną bazę PostgreSQL, a wywołania między nimi są synchroniczne, przez OpenFeign.',
          highlights: [
            'Stan magazynowy jest rezerwowany z blokadą pesymistyczną. Zadanie co 30 sekund zwalnia wygasłe rezerwacje.',
            'Stripe Checkout z podpisanymi webhookami. Dostawcy płatności są za interfejsem strategii.',
            'Zabezpieczenia oparte na JWT i cache produktów w Redis.',
            '26 klas testowych, w tym @WebMvcTest i @DataJpaTest.',
          ],
          nodes: {
            client: { label: 'Klient', description: 'Wszystkie zapytania wysyła przez gateway.' },
            gateway: { label: 'Gateway', description: 'Spring Cloud Gateway kieruje każde zapytanie do właściwego serwisu.' },
            user: { label: 'user', description: 'Konta klientów z własną bazą danych.' },
            cart: { label: 'cart', description: 'Koszyki. Pyta serwis product o pozycje.' },
            order: { label: 'order', description: 'Tworzy zamówienia z zawartości koszyka.' },
            product: { label: 'product', description: 'Katalog i rezerwacje magazynowe, z cache w Redis.' },
            payment: { label: 'payment', description: 'Uruchamia Stripe Checkout i obsługuje podpisane webhooki.' },
            stripe: { label: 'Stripe', description: 'Strona płatności i webhooki.' },
          },
        },
        'oswoj-krakow': {
          tag: 'Finał Open Data App 2026',
          summary: 'Asystent i mapa dla nowych mieszkańców Krakowa po polsku, ukraińsku i angielsku.',
          role: 'Team Lead w 3-osobowym zespole. Po mojej stronie: fundament aplikacji Next.js, CI, czat asystenta i widok mapy „Kraków w 15 minut”.',
          description:
            'Asystent odpowiada wyłącznie na podstawie oficjalnych miejskich kart usług i podaje linki do źródeł. Mapa wylicza dla dowolnego adresu indeks 15 minut od 0 do 100 na danych GTFS i OpenStreetMap.',
          highlights: [
            'Zaindeksowane 639 oficjalnych kart usług, każda odpowiedź ma link do źródła.',
            '98% w ewaluacji na 60 pytaniach w trzech językach.',
            'Łańcuch zapasowych dostawców modeli.',
            'Bez bazy danych: skrypty w Pythonie przygotowują statyczne pliki JSON i GeoJSON.',
          ],
          nodes: {
            browser: { label: 'Klient', description: 'Czat i mapa po polsku, ukraińsku lub angielsku.' },
            app: { label: 'Aplikacja', description: 'Aplikacja Next.js z czatem asystenta i widokiem mapy.' },
            models: { label: 'Modele', description: 'Łańcuch zapasowych dostawców, którzy tworzą odpowiedzi z kart usług.' },
            sources: { label: 'Otwarte dane', description: 'Miejskie karty usług, rozkłady GTFS i OpenStreetMap.' },
            scripts: { label: 'Skrypty', description: 'Skrypty w Pythonie zamieniają źródła w statyczne pliki.' },
            data: { label: 'Pliki statyczne', description: 'JSON i GeoJSON czytane przez aplikację. Nie ma bazy danych.' },
          },
          imageAlt:
            'Ekran Oswój Kraków: mapa z obszarem w zasięgu 15 minut od adresu, panel z indeksem 67 oraz pobliskimi żłobkami i przedszkolami, po prawej czat asystenta.',
        },
        clearpath: {
          tag: 'HackYeah 2026',
          summary: 'Mapa dostępności i tłoku w Krakowie dla osób na wózkach i z wózkami dziecięcymi.',
          role: 'Projekt zespołowy',
          description:
            'Prototyp z hackathonu. Gra w łapanie stworków zachęca do zgłaszania barier, a zdjęcia ze zgłoszeń sprawdza osobny serwis analizy obrazu.',
          highlights: [
            'API w Java 21 i Spring Boot z JWT, Flyway i PostGIS.',
            'Zgłoszenia ze zdjęciami przechodzą przez topiki Kafki photo.submitted i photo.analyzed.',
            'Trasy z OpenRouteService. Szacowanie tłoku na danych OpenStreetMap i GTFS.',
          ],
          nodes: {
            app: { label: 'Aplikacja', description: 'Aplikacja Flutter na Androida i web, z mapą i grą.' },
            api: { label: 'central-api', description: 'REST API w Spring Boot z JWT i migracjami Flyway.' },
            postgis: { label: 'Baza danych', description: 'PostgreSQL z PostGIS dla miejsc i zgłoszeń.' },
            ors: { label: 'ORS', description: 'OpenRouteService wyznacza trasy.' },
            kafka: { label: 'Kafka', description: 'Przenosi zdarzenia photo.submitted i photo.analyzed.' },
            vision: { label: 'vision', description: 'Serwis w Pythonie analizujący zdjęcia przez OpenCV i Gemini.' },
            gemini: { label: 'Gemini', description: 'Pomaga serwisowi vision ocenić zdjęcie.' },
          },
        },
      },
      'Wersja live',
    ),
  },
  about: {
    eyebrow: 'Studiuję informatykę na UKEN',
    lead: 'O',
    accent: 'mnie',
    paragraphs: [
      'Studiuję informatykę na UKEN, jestem na trzecim roku. Skupiam się na backendzie: Java, Spring Boot i Apache Kafka.',
      'Lubię rozpracowywać, jak serwisy się komunikują i co się dzieje, gdy któryś z nich zawiedzie. Szukam stażu lub stanowiska junior w backendzie w Krakowie.',
    ],
    facts: [
      { label: 'Lokalizacja', value: 'Kraków, Polska' },
      { label: 'Studia', value: 'Informatyka, UKEN, 3. rok' },
      { label: 'Specjalizacja', value: 'Java, Spring Boot, Apache Kafka' },
      { label: 'Szukam', value: 'Stażu lub stanowiska junior w backendzie' },
    ],
    stackGroups: [
      { label: 'Języki', items: STACK_ITEMS.languages },
      { label: 'Frameworki', items: STACK_ITEMS.frameworks },
      { label: 'Dane i komunikaty', items: STACK_ITEMS.data },
      { label: 'Narzędzia', items: STACK_ITEMS.tools },
      { label: 'Testy', items: STACK_ITEMS.testing },
    ],
    card: {
      role: 'Java Backend Developer',
      bio: 'Spring Boot i Kafka, Kraków.',
      contact: 'Kontakt',
      photoAlt: 'Zdjęcie: Vladyslav Hrabovskyi',
    },
  },
  contact: {
    eyebrow: 'Szukam stażu lub stanowiska junior',
    lead: 'Porozmawiajmy',
    accent: 'o pracy',
    copy: 'Kopiuj e-mail',
    copied: 'Skopiowano e-mail',
    cv: 'Pobierz CV',
    availability: 'Mieszkam w Krakowie i szukam stażu lub stanowiska junior w backendzie.',
  },
};
