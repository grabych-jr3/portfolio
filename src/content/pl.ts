import { buildProjects } from './shared';
import type { Content } from './types';

export const pl: Content = {
  meta: {
    title: 'Vladyslav Hrabovskyi | Java Backend Developer, Kraków',
    description:
      'Java backend developer z Krakowa: Spring Boot i Apache Kafka. Szukam stażu lub stanowiska junior. Projekty ze schematami architektury.',
  },
  nav: {
    home: 'Start',
    skills: 'Umiejętności',
    work: 'Projekty',
    contact: 'Kontakt',
    language: 'Język',
    theme: 'Zmień motyw',
    skip: 'Przejdź do treści',
  },
  hero: {
    greeting: 'Cześć, jestem Vlad',
    lead: 'Java backend developer z Krakowa. Buduję mikroserwisy w Spring Boot i Apache Kafka. Szukam stażu lub stanowiska junior.',
    cv: 'Pobierz CV',
    copy: 'Kopiuj e-mail',
    copied: 'Skopiowano e-mail',
    card: {
      role: 'Java Backend Developer',
      bio: 'Student informatyki na UKEN, buduję backendy.',
      contact: 'Kontakt',
      photoAlt: 'Zdjęcie: Vladyslav Hrabovskyi',
    },
  },
  about: {
    title: 'O mnie',
    paragraphs: [
      'Skupiam się na mikroserwisach sterowanych zdarzeniami w Javie, Spring Boot i Apache Kafka. Buduję systemy backendowe od początku do końca: architekturę, bazy danych, API, integracje z zewnętrznymi usługami i funkcje oparte na LLM.',
      'Jako Team Lead zaplanowałem i koordynowałem pracę, która doprowadziła nasz zespół od pomysłu do finału konkursu Open Data App 2026 Miasta Krakowa.',
      'Mówię po polsku (C1), angielsku (B2), ukraińsku (język ojczysty) i rosyjsku (C2).',
    ],
    education: {
      school: 'UKEN (Uniwersytet Komisji Edukacji Narodowej w Krakowie)',
      degree: 'Informatyka, studia licencjackie',
      note: 'paź 2024 - obecnie, 3. rok',
    },
  },
  skills: {
    title: 'Umiejętności',
    hint: 'Wybierz umiejętność, aby zobaczyć projekty, które z niej korzystają.',
    clear: 'Pokaż wszystkie',
    result: 'Projekty z technologią {skill}: {count}',
    none: 'Żaden z pokazanych tu projektów z niej nie korzysta.',
  },
  work: {
    badge: 'Projekty',
    title: 'Wybrane projekty',
    subtext: 'Otwórz projekt, aby zobaczyć zrzuty ekranu, szczegóły techniczne i linki.',
    open: 'Szczegóły',
    close: 'Zamknij',
    previous: 'Poprzedni obraz',
    next: 'Następny obraz',
    roleLabel: 'Rola',
    highlightsLabel: 'Rozwiązania techniczne',
    stackLabel: 'Stack',
    architectureLabel: 'Architektura',
    architectureHint: 'Najedź na element lub dotknij go, aby zobaczyć, co robi.',
    projects: buildProjects(
      {
        'job-analyzer': {
          tag: 'Mikroserwisy i Kafka',
          dates: 'sie 2026 - gru 2026',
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
          imageAlts: [
            'Strona główna Job Analyzer: nagłówek o dopasowaniu CV do ofert IT i przykładowa lista trzech ofert z ocenami 92, 74 i 58.',
            'Wyniki Job Analyzer z danymi demo: oferty ocenione na 92% i 81% względem wgranego CV, każda z krótkim uzasadnieniem.',
          ],
          nodes: {
            browser: { label: 'Klient web', description: 'Wysyła CV i odbiera wyniki jako strumień na żywo.' },
            api: { label: 'job-api-service', description: 'REST i SSE, JWT, limity zapytań, historia wyszukiwań i tracker aplikacji.' },
            postgres: { label: 'Baza danych', description: 'Przechowuje konta, historię wyszukiwań i tracker aplikacji.' },
            redis: { label: 'Cache', description: 'Wspólny dla trzech serwisów: pliki CV, profile kandydatów, zebrane oferty, wyniki i limity zapytań.' },
            kafka: { label: 'Broker wiadomości', description: 'Topiki tasks-topic, found-offers-topic i completed-offers-topic łączą serwisy.' },
            search: { label: 'search-service', description: 'Równolegle scrapuje JustJoin IT, BulldogJob i Pracuj.pl na wirtualnych wątkach Javy 21.' },
            analyzer: { label: 'analyzer-service', description: 'Czyta CV przez PDFBox i ocenia oferty w paczkach przez Spring AI.' },
            gemini: { label: 'LLM', description: 'Zwraca ocenę dopasowania wraz z uzasadnieniem.' },
          },
        },
        'scalable-e-commerce': {
          tag: 'Zadanie z roadmap.sh',
          dates: 'maj 2026 - lip 2026',
          summary: 'Backend sklepu internetowego z siedmiu serwisów Spring, z płatnościami Stripe.',
          role: 'Projekt solo',
          description:
            'Backend sklepu na podstawie zadania z roadmap.sh: API Gateway, rejestr Eureka oraz serwisy user, product, cart, order i payment. Każdy serwis biznesowy ma własną bazę PostgreSQL, a wywołania między nimi są synchroniczne, przez OpenFeign.',
          highlights: [
            'Brak nadsprzedaży przy 600 równoczesnych zapytaniach: stan jest rezerwowany z blokadą pesymistyczną.',
            'Zadanie co 30 sekund zwalnia wygasłe rezerwacje.',
            'Stripe Checkout z podpisanymi webhookami. Dostawcy płatności są za interfejsem strategii.',
            'Zabezpieczenia oparte na JWT i cache produktów w Redis.',
            '26 klas testowych, w tym @WebMvcTest i @DataJpaTest.',
          ],
          imageAlts: [
            'Wynik testu obciążenia: 600 równoczesnych zapytań o 100 sztuk, 100 rezerwacji, 500 odmów, brak nadsprzedaży.',
            'Kod Java z ProductRepository: odczyt z pesymistyczną blokadą zapisu i zapytanie przywracające stan z wygasłych rezerwacji.',
          ],
          nodes: {
            client: { label: 'Klient API', description: 'Wszystkie zapytania wysyła przez gateway.' },
            gateway: { label: 'api-gateway', description: 'Sprawdza dostęp i kieruje zapytania przez Spring Cloud Gateway.' },
            user: { label: 'user-service', description: 'Konta klientów i logowanie, z własną bazą PostgreSQL.' },
            cart: { label: 'cart-service', description: 'Koszyki we własnej bazie PostgreSQL. Pyta product-service o pozycje.' },
            order: { label: 'order-service', description: 'Tworzy zamówienia z zawartości koszyka, z własną bazą PostgreSQL.' },
            product: { label: 'product-service', description: 'Katalog i rezerwacje magazynowe w PostgreSQL, z cache w Redis.' },
            payment: { label: 'payment-service', description: 'Uruchamia Stripe Checkout i obsługuje podpisane webhooki, z własną bazą PostgreSQL.' },
            stripe: { label: 'Płatności', description: 'Strona płatności i webhooki.' },
          },
        },
        'oswoj-krakow': {
          tag: 'Finał Open Data App 2026',
          dates: 'paź 2026 - lis 2026',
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
          imageAlts: [
            'Mapa Krakowa w Oswój Kraków pokolorowana według indeksu 15 minut, z panelem warstw i czatem asystenta po prawej.',
            'Obszar 15 minut wokół jednego adresu w Oswój Kraków: indeks 67, pobliskie żłobki i przedszkola oraz czat asystenta.',
            'Asystent Oswój Kraków odpowiada o numerze PESEL: termin i wymagane dokumenty z oficjalnej karty usługi.',
          ],
          nodes: {
            browser: { label: 'Klient web', description: 'Czat i mapa po polsku, ukraińsku lub angielsku.' },
            app: { label: 'Aplikacja web', description: 'Czat asystenta i widok mapy w jednej aplikacji Next.js.' },
            models: { label: 'Dostawcy LLM', description: 'Łańcuch zapasowych dostawców, którzy tworzą odpowiedzi z kart usług.' },
            sources: { label: 'Otwarte dane', description: 'Miejskie karty usług, rozkłady GTFS i OpenStreetMap.' },
            scripts: { label: 'Skrypty danych', description: 'Zamieniają otwarte dane w statyczne pliki.' },
            data: { label: 'Pliki statyczne', description: 'Aplikacja czyta te pliki. Nie ma bazy danych.' },
          },
        },
        clearpath: {
          tag: 'HackYeah 2026',
          dates: 'paź 2026',
          summary: 'Mapa dostępności i tłoku w Krakowie dla osób na wózkach i z wózkami dziecięcymi.',
          role: 'Projekt zespołowy',
          description:
            'Prototyp z hackathonu. Gra w łapanie stworków zachęca do zgłaszania barier, a zdjęcia ze zgłoszeń sprawdza osobny serwis analizy obrazu.',
          highlights: [
            'API w Java 21 i Spring Boot z JWT, Flyway i PostGIS.',
            'Zgłoszenia ze zdjęciami przechodzą przez topiki Kafki photo.submitted i photo.analyzed.',
            'Trasy z OpenRouteService. Szacowanie tłoku na danych OpenStreetMap i GTFS.',
          ],
          imageAlts: [
            'Trzy ekrany telefonu z ClearPath: mapa z miejscami, informacje o dostępności Zamku na Wawelu i skaner ze stworkiem smokiem.',
          ],
          nodes: {
            app: { label: 'Aplikacja mobilna', description: 'Aplikacja na Androida i web, z mapą i grą.' },
            api: { label: 'central-api', description: 'REST API z JWT i migracjami Flyway.' },
            postgis: { label: 'Baza danych', description: 'Miejsca i zgłoszenia wraz ze współrzędnymi.' },
            ors: { label: 'Trasy', description: 'Wyznacza trasy dla wózków.' },
            kafka: { label: 'Broker wiadomości', description: 'Przenosi zdarzenia photo.submitted i photo.analyzed.' },
            vision: { label: 'vision-service', description: 'Analizuje zgłoszone zdjęcia przez OpenCV i Gemini.' },
            gemini: { label: 'LLM', description: 'Pomaga vision-service ocenić zdjęcie.' },
          },
        },
      },
      'Wersja live',
    ),
  },
  contact: {
    badge: 'Kontakt',
    title: 'Napisz do mnie',
    text: 'W sprawie stażu lub stanowiska junior w backendzie napisz e-mail albo odezwij się na LinkedIn.',
    write: 'Napisz e-mail',
  },
};
