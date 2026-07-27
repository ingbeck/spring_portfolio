export type Lang = 'en' | 'de'

export type LogLine =
  | { kind: 'plain' | 'banner'; text: string }
  | { kind: 'log'; ts: string; level: 'INFO' | 'WARN'; logger: string; msg: string }

interface PipelineNode {
  id: string
  ann: string
  name: string
  text: string
  edge: boolean
}

interface ServiceMetric {
  id: string
  label: string
  value: string
}

interface Service {
  id: string
  status: string
  title: string
  text: string
  metrics: ServiceMetric[]
  stack: string
}

interface Translation {
  meta: { htmlLang: string }
  topbar: {
    nav: { pipeline: string; stack: string; work: string; contact: string }
    langLabel: string
  }
  hero: {
    bootLines: LogLine[]
    skipBoot: string
    eyebrow: string
    h1Line1: string
    h1Line2: string
    ctaContact: string
    ctaWork: string
  }
  pipeline: {
    secLabel: string
    h2: string
    intro: string
    nodes: PipelineNode[]
    metaP99: { prefix: string; value: string }
    metaCoverage: { prefix: string; value: string }
    metaHop: { prefix: string; value: string }
  }
  stack: {
    secLabel: string
    h2: string
    intro: string
    comments: { contracts: string; observability: string; cleverness: string }
  }
  work: {
    secLabel: string
    h2: string
    introBefore: string
    introBold: string
    services: Service[]
  }
  about: {
    secLabel: string
    h2: string
    lede: string
    p2: string
    p3: string
    facts: {
      location: { label: string; value: string }
      experience: { label: string; value: string }
      focus: { label: string; value: string }
      languages: { label: string; value: string }
      availability: { label: string; value: string }
    }
  }
  contact: {
    secLabel: string
    h2: string
    intro: string
    emailLabel: string
    githubLabel: string
    linkedinLabel: string
    curl: {
      subject: string
      budget: string
      replyWithin: string
      coffee: string
    }
  }
  footer: {
    copyright: (year: number) => string
    shutdown: string
    scrollTop: string
  }
}

const heroBootLinesShared: LogLine[] = [
  { kind: 'plain', text: '$ java -jar ingo-becker.jar' },
  { kind: 'plain', text: '' },
  { kind: 'banner', text: '  .   ____          _            __ _ _' },
  { kind: 'banner', text: ' /\\\\ / ___\'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\' },
  { kind: 'banner', text: '( ( )\\___ | \'_ | \'_| | \'_ \\/ _` | \\ \\ \\ \\' },
  { kind: 'banner', text: String.raw` \\/  ___)| |_)| | | | | || (_| |  ) ) ) )` },
  { kind: 'banner', text: String.raw`  '  |____| .__|_| |_|_| |_\__, | / / / /` },
  { kind: 'banner', text: ' =========|_|==============|___/=/_/_/_/' },
  { kind: 'plain', text: ' :: Spring Boot ::                (v3.3.x)' },
  { kind: 'plain', text: '' },
]

export const translations: Record<Lang, Translation> = {
  en: {
    meta: { htmlLang: 'en' },
    topbar: {
      nav: {
        pipeline: 'how-i-work',
        stack: 'stack',
        work: 'work',
        contact: 'contact',
      },
      langLabel: 'language',
    },
    hero: {
      bootLines: [
        ...heroBootLinesShared,
        {
          kind: 'log',
          ts: '09:41:02.114',
          level: 'INFO',
          logger: 'PortfolioApplication',
          msg: 'Starting on JVM 21 with profile "production"',
        },
        {
          kind: 'log',
          ts: '09:41:02.387',
          level: 'INFO',
          logger: 'TomcatWebServer',
          msg: 'Tomcat started on port 8080 (https)',
        },
        {
          kind: 'log',
          ts: '09:41:02.401',
          level: 'WARN',
          logger: 'HypeFilter',
          msg: 'Buzzwords disabled. Shipping actual software.',
        },
        {
          kind: 'log',
          ts: '09:41:02.512',
          level: 'INFO',
          logger: 'PortfolioApplication',
          msg: 'Started PortfolioApplication in 0.912 seconds',
        },
      ],
      skipBoot: 'skip boot ↵',
      eyebrow: 'application running · port 8080 · köln, de',
      h1Line1: "Backends that don't blink.",
      h1Line2: "Frontends that don't fight you.",
      ctaContact: 'POST /contact',
      ctaWork: 'GET /work',
    },
    pipeline: {
      secLabel: 'RequestLifecycle : tracing one request through my work',
      h2: 'Every millisecond of a request is a design decision.',
      intro:
        "This is the path I obsess over. Clean layering isn't ceremony — it's what makes a system testable on Tuesday and debuggable at 3 a.m. on Saturday.",
      nodes: [
        {
          id: 'client',
          ann: 'HTTPS · JSON',
          name: 'Client',
          text: 'Browser, mobile app, or another service. Contract defined first, in OpenAPI.',
          edge: true,
        },
        {
          id: 'web',
          ann: '@RestController',
          name: 'Web layer',
          text: 'Validation, auth, versioning. Thin by principle — no business logic lives here.',
          edge: false,
        },
        {
          id: 'domain',
          ann: '@Service · @Transactional',
          name: 'Domain layer',
          text: 'Where the rules live. Pure, unit-tested, framework-agnostic where it counts.',
          edge: false,
        },
        {
          id: 'data',
          ann: '@Repository · JPA / jOOQ',
          name: 'Data layer',
          text: 'Indexed, profiled queries. Flyway-migrated schemas. No surprise N+1s.',
          edge: false,
        },
        {
          id: 'persistence',
          ann: 'PostgreSQL · Redis · Kafka',
          name: 'Persistence & events',
          text: 'The source of truth, the cache in front of it, and the events that fan out.',
          edge: true,
        },
      ],
      metaP99: { prefix: 'typical p99', value: '< 50 ms' },
      metaCoverage: { prefix: 'test coverage on domain code', value: '> 90%' },
      metaHop: { prefix: 'every hop', value: 'traced & metered' },
    },
    stack: {
      secLabel: "ConfigLoader : profile 'production' active",
      h2: 'Configuration over guesswork.',
      intro:
        "Ten years on the JVM, the last seven of them deep in the Spring ecosystem. The frontend column is real, not decorative — I ship the whole vertical.",
      comments: {
        contracts: '# the API spec is the meeting',
        observability: "# if it isn't measured, it isn't done",
        cleverness: '# boring code, interesting systems',
      },
    },
    work: {
      secLabel: 'ServiceRegistry : 3 of 14 services shown',
      h2: 'Selected systems, reported like services.',
      introBefore: "Numbers from production, because that's where software either works or doesn't. ",
      introBold: 'All client names withheld; metrics are real.',
      services: [
        {
          status: 'UP · since 2023',
          title: 'Checkout platform, fashion e-commerce',
          text: 'Rebuilt a monolith checkout into Spring Boot services with Kafka-backed order events. Survived two Black Fridays without a single dropped order.',
          metrics: [
            { id: 'peakLoad', label: 'peak load', value: '1,400 req/s' },
            { id: 'p99Latency', label: 'p99 latency', value: '38 ms' },
            { id: 'uptime', label: 'uptime, 12 mo', value: '99.98%' },
            { id: 'teamSize', label: 'team size', value: '4 devs' },
          ],
          id: 'checkout',
          stack: 'spring-boot · kafka · postgres · redis · react',
        },
        {
          status: 'UP · since 2024',
          title: 'Payments reconciliation engine',
          text: 'Batch + streaming engine matching PSP settlements against ledger entries for a fintech. Found €240k of silent mismatches in its first month.',
          metrics: [
            { id: 'recordsPerNight', label: 'records / night', value: '9.2 M' },
            { id: 'matchRate', label: 'match rate', value: '99.97%' },
            { id: 'batchWindow', label: 'batch window', value: '−68%' },
            { id: 'auditTrail', label: 'audit trail', value: 'complete' },
          ],
          id: 'payments',
          stack: 'spring-batch · jooq · postgres · grafana',
        },
        {
          status: 'UP · since 2022',
          title: 'Live logistics tracking API',
          text: 'Real-time shipment tracking over WebSockets and REST for a freight network — position updates, ETAs, and webhooks for 30+ integrators.',
          metrics: [
            { id: 'concurrentStreams', label: 'concurrent streams', value: '18k' },
            { id: 'updateLatency', label: 'update latency', value: '< 200 ms' },
            { id: 'integrators', label: 'integrators', value: '30+' },
            { id: 'sdkLanguages', label: 'sdk languages', value: '3' },
          ],
          id: 'logistics',
          stack: 'spring-webflux · kafka · redis · typescript',
        },
      ],
    },
    about: {
      secLabel: 'AboutHandler : human behind the services',
      h2: 'Fullstack, with the center of gravity in the backend.',
      lede: "Most outages I've debugged weren't caused by exotic bugs. They were caused by systems nobody could reason about. So I build the other kind.",
      p2: 'That means contracts before code, migrations before features, and dashboards before launch. On the frontend I keep the same discipline: typed APIs end to end, honest loading states, interfaces that tell users the truth about what the system is doing.',
      p3: 'Based in Köln, working remote-first across the EU. Available for backend-heavy product teams and complicated migrations other people politely decline.',
      facts: {
        location: { label: 'location', value: 'Köln, Germany (CET)' },
        experience: { label: 'experience', value: '10 years on the JVM' },
        focus: { label: 'focus', value: 'Spring Boot · APIs · data' },
        languages: { label: 'languages', value: 'DE · EN' },
        availability: { label: 'availability', value: '● open from Aug 2026' },
      },
    },
    contact: {
      secLabel: 'ContactController : accepting requests',
      h2: 'One endpoint left to call.',
      intro:
        "Tell me what you're building and where it hurts — current stack, load profile, deadline. I reply within one business day, usually with questions.",
      emailLabel: 'hello@ingobecker.de',
      githubLabel: 'GitHub ↗',
      linkedinLabel: 'LinkedIn ↗',
      curl: {
        subject: 'we need a backend that scales',
        budget: 'honest',
        replyWithin: '24h',
        coffee: 'included',
      },
    },
    footer: {
      copyright: (year) => `© ${year} Ingo Becker — built by hand, no template harmed`,
      shutdown: 'INFO --- Application shutdown hooks registered.',
      scrollTop: 'scroll to top ↑',
    },
  },
  de: {
    meta: { htmlLang: 'de' },
    topbar: {
      nav: {
        pipeline: 'wie-ich-arbeite',
        stack: 'stack',
        work: 'arbeit',
        contact: 'kontakt',
      },
      langLabel: 'sprache',
    },
    hero: {
      bootLines: [
        ...heroBootLinesShared,
        {
          kind: 'log',
          ts: '09:41:02.114',
          level: 'INFO',
          logger: 'PortfolioApplication',
          msg: 'Starte auf JVM 21 mit Profil "production"',
        },
        {
          kind: 'log',
          ts: '09:41:02.387',
          level: 'INFO',
          logger: 'TomcatWebServer',
          msg: 'Tomcat gestartet auf Port 8080 (https)',
        },
        {
          kind: 'log',
          ts: '09:41:02.401',
          level: 'WARN',
          logger: 'HypeFilter',
          msg: 'Buzzwords deaktiviert. Es wird echte Software ausgeliefert.',
        },
        {
          kind: 'log',
          ts: '09:41:02.512',
          level: 'INFO',
          logger: 'PortfolioApplication',
          msg: 'PortfolioApplication gestartet in 0,912 Sekunden',
        },
      ],
      skipBoot: 'boot überspringen ↵',
      eyebrow: 'anwendung läuft · port 8080 · köln, de',
      h1Line1: 'Backends, die nicht blinzeln.',
      h1Line2: 'Frontends, die nicht gegen dich arbeiten.',
      ctaContact: 'POST /kontakt',
      ctaWork: 'GET /arbeit',
    },
    pipeline: {
      secLabel: 'RequestLifecycle : ein Request durch meine Arbeit verfolgt',
      h2: 'Jede Millisekunde eines Requests ist eine Designentscheidung.',
      intro:
        'Das ist der Pfad, um den ich mich kümmere. Sauberes Schichten ist keine Förmlichkeit — es macht ein System dienstags testbar und samstags um 3 Uhr nachts debuggbar.',
      nodes: [
        {
          id: 'client',
          ann: 'HTTPS · JSON',
          name: 'Client',
          text: 'Browser, mobile App oder ein anderer Service. Der Vertrag wird zuerst definiert, in OpenAPI.',
          edge: true,
        },
        {
          id: 'web',
          ann: '@RestController',
          name: 'Webschicht',
          text: 'Validierung, Auth, Versionierung. Prinzipiell dünn — hier lebt keine Fachlogik.',
          edge: false,
        },
        {
          id: 'domain',
          ann: '@Service · @Transactional',
          name: 'Domänenschicht',
          text: 'Hier leben die Regeln. Rein, unit-getestet, dort framework-unabhängig, wo es zählt.',
          edge: false,
        },
        {
          id: 'data',
          ann: '@Repository · JPA / jOOQ',
          name: 'Datenschicht',
          text: 'Indizierte, profilierte Queries. Mit Flyway migrierte Schemas. Keine überraschenden N+1-Probleme.',
          edge: false,
        },
        {
          id: 'persistence',
          ann: 'PostgreSQL · Redis · Kafka',
          name: 'Persistenz & Events',
          text: 'Die Quelle der Wahrheit, der Cache davor und die Events, die daraus verteilt werden.',
          edge: true,
        },
      ],
      metaP99: { prefix: 'typische p99', value: '< 50 ms' },
      metaCoverage: { prefix: 'Testabdeckung im Domänencode', value: '> 90%' },
      metaHop: { prefix: 'jeder Hop', value: 'verfolgt & gemessen' },
    },
    stack: {
      secLabel: "ConfigLoader : Profil 'production' aktiv",
      h2: 'Konfiguration statt Rätselraten.',
      intro:
        'Zehn Jahre auf der JVM, davon die letzten sieben tief im Spring-Ökosystem. Die Frontend-Spalte ist real, nicht dekorativ — ich liefere den ganzen Stack.',
      comments: {
        contracts: '# die API-Spec ist das Meeting',
        observability: '# was nicht gemessen wird, ist nicht fertig',
        cleverness: '# langweiliger Code, interessante Systeme',
      },
    },
    work: {
      secLabel: 'ServiceRegistry : 3 von 14 Services angezeigt',
      h2: 'Ausgewählte Systeme, dargestellt wie Services.',
      introBefore:
        'Zahlen aus der Produktion, denn dort funktioniert Software — oder eben nicht. ',
      introBold: 'Alle Kundennamen zurückgehalten; die Kennzahlen sind echt.',
      services: [
        {
          status: 'UP · seit 2023',
          title: 'Checkout-Plattform, Fashion-E-Commerce',
          text: 'Einen monolithischen Checkout zu Spring-Boot-Services mit Kafka-basierten Bestellevents umgebaut. Zwei Black Fridays ohne eine einzige verlorene Bestellung überstanden.',
          metrics: [
            { id: 'peakLoad', label: 'Spitzenlast', value: '1.400 req/s' },
            { id: 'p99Latency', label: 'p99-Latenz', value: '38 ms' },
            { id: 'uptime', label: 'Verfügbarkeit, 12 Mon.', value: '99,98 %' },
            { id: 'teamSize', label: 'Teamgröße', value: '4 Devs' },
          ],
          id: 'checkout',
          stack: 'spring-boot · kafka · postgres · redis · react',
        },
        {
          status: 'UP · seit 2024',
          title: 'Zahlungsabgleich-Engine',
          text: 'Batch- und Streaming-Engine, die PSP-Settlements mit Buchungseinträgen für ein Fintech abgleicht. Fand im ersten Monat 240.000 € an stillen Abweichungen.',
          metrics: [
            { id: 'recordsPerNight', label: 'Datensätze / Nacht', value: '9,2 Mio.' },
            { id: 'matchRate', label: 'Trefferquote', value: '99,97 %' },
            { id: 'batchWindow', label: 'Batch-Fenster', value: '−68 %' },
            { id: 'auditTrail', label: 'Audit-Trail', value: 'vollständig' },
          ],
          id: 'payments',
          stack: 'spring-batch · jooq · postgres · grafana',
        },
        {
          status: 'UP · seit 2022',
          title: 'Live-Logistik-Tracking-API',
          text: 'Echtzeit-Sendungsverfolgung über WebSockets und REST für ein Frachtnetzwerk — Positionsupdates, ETAs und Webhooks für über 30 Integratoren.',
          metrics: [
            { id: 'concurrentStreams', label: 'gleichzeitige Streams', value: '18k' },
            { id: 'updateLatency', label: 'Update-Latenz', value: '< 200 ms' },
            { id: 'integrators', label: 'Integratoren', value: '30+' },
            { id: 'sdkLanguages', label: 'SDK-Sprachen', value: '3' },
          ],
          id: 'logistics',
          stack: 'spring-webflux · kafka · redis · typescript',
        },
      ],
    },
    about: {
      secLabel: 'AboutHandler : der Mensch hinter den Services',
      h2: 'Fullstack, mit Schwerpunkt im Backend.',
      lede: 'Die meisten Ausfälle, die ich debuggt habe, kamen nicht von exotischen Bugs. Sie kamen von Systemen, die niemand nachvollziehen konnte. Also baue ich die andere Art.',
      p2: 'Das heißt: Verträge vor Code, Migrationen vor Features und Dashboards vor dem Launch. Im Frontend halte ich die gleiche Disziplin: durchgängig typisierte APIs, ehrliche Ladezustände, Oberflächen, die Nutzern die Wahrheit darüber sagen, was das System gerade tut.',
      p3: 'Ansässig in Köln, arbeite remote-first in der ganzen EU. Verfügbar für backend-lastige Produktteams und komplizierte Migrationen, die andere höflich ablehnen.',
      facts: {
        location: { label: 'standort', value: 'Köln, Deutschland (MEZ)' },
        experience: { label: 'erfahrung', value: '10 Jahre auf der JVM' },
        focus: { label: 'fokus', value: 'Spring Boot · APIs · Daten' },
        languages: { label: 'sprachen', value: 'DE · EN' },
        availability: { label: 'verfügbarkeit', value: '● verfügbar ab Aug. 2026' },
      },
    },
    contact: {
      secLabel: 'ContactController : nimmt Anfragen an',
      h2: 'Nur noch ein Endpunkt zu erreichen.',
      intro:
        'Erzähl mir, was du baust und wo es wehtut — aktueller Stack, Lastprofil, Deadline. Ich antworte innerhalb eines Werktages, meist mit Rückfragen.',
      emailLabel: 'hello@ingobecker.de',
      githubLabel: 'GitHub ↗',
      linkedinLabel: 'LinkedIn ↗',
      curl: {
        subject: 'wir brauchen ein Backend, das skaliert',
        budget: 'ehrlich',
        replyWithin: '24h',
        coffee: 'inklusive',
      },
    },
    footer: {
      copyright: (year) => `© ${year} Ingo Becker — von Hand gebaut, kein Template zu Schaden gekommen`,
      shutdown: 'INFO --- Shutdown-Hooks der Anwendung registriert.',
      scrollTop: 'nach oben scrollen ↑',
    },
  },
}
