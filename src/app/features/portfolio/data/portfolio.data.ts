import {
  Experience,
  LocalizedText,
  Metric,
  Project,
  SkillCategory
} from '../models/portfolio.models';

export const HEADLINE = 'Mauro Becares';

export const ROLE: LocalizedText = {
  es: 'Construyo soluciones .NET que convierten procesos complejos en productos confiables.',
  en: 'I build .NET solutions that turn complex processes into reliable products.'
};

export const NAVIGATION = {
  about: { es: 'Sobre mí', en: 'About' },
  skills: { es: 'Tecnologías', en: 'Skills' },
  experience: { es: 'Experiencia', en: 'Experience' },
  projects: { es: 'Proyectos', en: 'Projects' },
  contact: { es: 'Contacto', en: 'Contact' }
};

export const HERO = {
  eyebrow: {
    es: 'Fullstack Developer · Ecosistema .NET',
    en: 'Fullstack Developer · .NET ecosystem'
  },
  availability: {
    es: 'Disponible para nuevos desafíos',
    en: 'Open to new opportunities'
  },
  intro: {
    es: 'Técnico Universitario en Programación por la UTN FRRO. Desarrollo software para transporte, gestión operativa y productos digitales con foco en arquitectura, rendimiento y valor de negocio.',
    en: 'Technical University Programmer from UTN FRRO. I develop software for transportation, operations management, and digital products, with a focus on architecture, performance, and business value.'
  },
  primaryAction: { es: 'Ver proyectos', en: 'View projects' },
  secondaryAction: { es: 'Escribime por email', en: 'Send me an email' }
};

export const METRICS: Metric[] = [
  {
    value: '2+',
    label: { es: 'Años de experiencia profesional', en: 'Years of professional experience' }
  },
  {
    value: '10+',
    label: {
      es: 'Proyectos en los que participé',
      en: 'Projects delivered and contributed to'
    }
  },
  {
    value: '3',
    label: {
      es: 'Focos: backend, web y automatización',
      en: 'Focus areas: backend, web, and automation'
    }
  }
];

export const ABOUT = {
  title: { es: 'Ingeniería con mirada de producto', en: 'Engineering with a product mindset' },
  paragraphA: {
    es: 'Trabajo como Fullstack Developer .NET con una base sólida en backend, arquitectura limpia y mantenibilidad. Desarrollo sistemas de gestión y diagramación para transporte público, integrando tecnología legacy con soluciones modernas sin perder continuidad operativa.',
    en: 'I work as a .NET Fullstack Developer with a strong foundation in backend engineering, clean architecture, and maintainability. I build management and planning systems for public transportation, integrating legacy technology with modern solutions while preserving operational continuity.'
  },
  paragraphB: {
    es: 'Me interesa entender el problema antes de escribir código. Busco soluciones claras, escalables y fáciles de sostener; además desarrollo proyectos freelance con Angular y automatizaciones con n8n para reducir tareas repetitivas.',
    en: 'I care about understanding the problem before writing code. I aim for clear, scalable, and maintainable solutions; I also build freelance Angular projects and n8n automations that reduce repetitive work.'
  },
  focusLabel: { es: 'Cómo aporto valor', en: 'How I create value' },
  focusAreas: [
    { es: 'Arquitectura y APIs', en: 'Architecture and APIs' },
    { es: 'Modernización de sistemas', en: 'Legacy modernization' },
    { es: 'Experiencias web', en: 'Web experiences' },
    { es: 'Automatización de procesos', en: 'Process automation' }
  ]
};

export const SKILLS: SkillCategory[] = [
  {
    title: { es: 'Backend', en: 'Backend' },
    technologies: [
      {
        name: 'C#',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'
      },
      {
        name: '.NET',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg'
      },
      {
        name: 'ASP.NET MVC',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg'
      },
      {
        name: 'ASP.NET Web API',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg'
      },
      {
        name: 'WebForms',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg'
      },
      {
        name: 'Python',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
      },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' }
    ]
  },
  {
    title: { es: 'Frontend', en: 'Frontend' },
    technologies: [
      {
        name: 'Angular',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg'
      },
      {
        name: 'JavaScript',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
      },
      {
        name: 'jQuery',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg'
      },
      {
        name: 'HTML',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
      },
      {
        name: 'CSS',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
      },
      {
        name: 'React',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
      },
      {
        name: 'Next.js',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'
      }
    ]
  },
  {
    title: { es: 'Datos y cloud', en: 'Data and cloud' },
    technologies: [
      {
        name: 'SQL Server',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg'
      },
      {
        name: 'MySQL',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
      },
      {
        name: 'MongoDB',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'
      },
      {
        name: 'SQLite',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg'
      },
      {
        name: 'Azure',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg'
      },
      {
        name: 'Docker',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'
      },
      {
        name: 'Kubernetes',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg'
      }
    ]
  },
  {
    title: { es: 'Herramientas', en: 'Tooling' },
    technologies: [
      {
        name: 'Git',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
      },
      { name: 'GitHub', icon: 'https://cdn.simpleicons.org/github/ffffff' },
      {
        name: 'Azure DevOps',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuredevops/azuredevops-original.svg'
      },
      { name: 'JWT', icon: 'https://cdn.simpleicons.org/jsonwebtokens/ffffff' },
      { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/ea4b71' }
    ]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    period: { es: 'Noviembre 2025 — Actualidad', en: 'November 2025 — Present' },
    company: 'Efisat+',
    role: 'Fullstack Developer .NET',
    highlights: [
      {
        es: 'Desarrollo y mantenimiento de sistemas de gestión y diagramación de transporte urbano e interurbano.',
        en: 'Development and maintenance of urban and interurban transport management and planning systems.'
      },
      {
        es: 'Implementación de interfaces en ASPX para aplicaciones legacy y Angular para nuevos módulos.',
        en: 'Interface implementation in ASPX for legacy applications and Angular for modern modules.'
      },
      {
        es: 'Integración de WebSockets para monitoreo de flota y geolocalización en tiempo real.',
        en: 'WebSocket integration for fleet monitoring and real-time geolocation.'
      },
      {
        es: 'Trabajo colaborativo en Azure DevOps aplicando buenas prácticas de desarrollo.',
        en: 'Collaborative delivery with Azure DevOps following strong engineering practices.'
      }
    ]
  },
  {
    period: { es: 'Febrero 2024 — Noviembre 2025', en: 'February 2024 — November 2025' },
    company: 'Autoelevadores Silcar S.R.L.',
    role: 'Fullstack Developer .NET',
    highlights: [
      {
        es: 'Desarrollo de un sistema de gestión interno en ASP.NET MVC y SQL Server.',
        en: 'Development of an internal management platform using ASP.NET MVC and SQL Server.'
      },
      {
        es: 'Migración progresiva desde Visual FoxPro hacia una arquitectura moderna en .NET.',
        en: 'Progressive migration from Visual FoxPro to a modern .NET architecture.'
      },
      {
        es: 'Diseño de interfaces responsivas con HTML, CSS, jQuery y Bootstrap.',
        en: 'Responsive interface design using HTML, CSS, jQuery, and Bootstrap.'
      },
      {
        es: 'Aplicación de principios SOLID y separación de responsabilidades en capas de negocio.',
        en: 'Applied SOLID principles and clear separation of concerns in business layers.'
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    name: 'Baldur Group',
    kind: { es: 'Plataforma corporativa', en: 'Corporate platform' },
    description: {
      es: 'Sitio corporativo para servicios de recursos humanos y control documental, diseñado para convertir visitas en consultas y transmitir confianza desde el primer contacto.',
      en: 'Corporate website for HR and document control services, designed to turn visits into qualified inquiries and build trust from the first interaction.'
    },
    stack: 'React · TypeScript · SCSS · .NET Minimal API',
    website: 'https://www.baldurgroup.com/',
    repository: 'https://github.com/MauroGBecares/Baldur-page',
    extraRepository: 'https://github.com/MauroGBecares/minimal-api-send-email'
  },
  {
    name: 'Electricista',
    kind: { es: 'Landing de servicios', en: 'Services landing page' },
    description: {
      es: 'Experiencia mobile-first para un servicio técnico local, con una arquitectura de contenido directa y orientada a generar contactos.',
      en: 'Mobile-first experience for a local technical service, with a direct content structure focused on generating customer inquiries.'
    },
    stack: 'JavaScript · HTML · CSS',
    website: 'https://electricistaedgardo.com/',
    repository: 'https://github.com/MauroGBecares/pagina-electricista'
  },
  {
    name: 'Melodify',
    kind: { es: 'API REST', en: 'REST API' },
    description: {
      es: 'API en .NET para compra y consulta de álbumes musicales, desarrollada en equipo con autenticación JWT y una base preparada para crecer.',
      en: '.NET API for purchasing and browsing music albums, built collaboratively with JWT authentication and a scalable foundation.'
    },
    stack: 'ASP.NET Web API · C# · SQL · JWT',
    repository: 'https://github.com/marianocastellielias/Melodify'
  },
  {
    name: 'Autoservicio Veterinaria',
    kind: { es: 'Software de gestión', en: 'Management software' },
    description: {
      es: 'Sistema de administración de ventas por autoservicio construido con C#, WinForms y SQL; una base importante en mi evolución profesional.',
      en: 'Self-service sales administration system built with C#, WinForms, and SQL; a foundational project in my professional journey.'
    },
    stack: 'C# · WinForms · SQL',
    repository: 'https://github.com/MauroGBecares/Autoservicio-Veterinaria'
  }
];

export const LABELS = {
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
  aboutEyebrow: { es: 'Perfil', en: 'Profile' },
  stackEyebrow: { es: 'Tecnologías', en: 'Technology' },
  experienceEyebrow: { es: 'Trayectoria', en: 'Career' },
  projectsEyebrow: { es: 'Proyectos', en: 'Projects' },
  contactEyebrow: { es: 'Contacto', en: 'Contact' },
  stackTitle: {
    es: 'Tecnologías que uso para construir',
    en: 'Technologies I use to build'
  },
  stackSubtitle: {
    es: 'Un stack versátil para llevar productos de la idea a producción.',
    en: 'A versatile stack for taking products from idea to production.'
  },
  experienceTitle: {
    es: 'Experiencia que genera impacto',
    en: 'Experience that creates impact'
  },
  projectsTitle: {
    es: 'Una selección de mi trabajo',
    en: 'A selection of my work'
  },
  contactKicker: {
    es: '¿Construimos algo juntos?',
    en: 'Shall we build something together?'
  },
  contactTitle: {
    es: 'Conversemos sobre tu próximo proyecto',
    en: 'Let’s talk about your next project'
  },
  contactDescription: {
    es: 'Si buscás sumar un perfil .NET a tu equipo o necesitás transformar una idea en software, estoy a un mensaje de distancia.',
    en: 'If you need a .NET developer on your team or want to turn an idea into software, I’m one message away.'
  },
  website: { es: 'Ver sitio', en: 'Live site' },
  repository: { es: 'Código', en: 'Code' },
  contactApi: { es: 'API de contacto', en: 'Contact API' },
  backToTop: { es: 'Volver arriba', en: 'Back to top' }
};

export const CONTACT_LINKS = {
  email: 'mailto:maurobecares26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mauro-b%C3%A9cares-b4a145253/',
  github: 'https://github.com/MauroGBecares'
};

export const LOCATION = 'Rosario, Santa Fe, Argentina';
export const STATUS = '.NET · Angular · Azure';
