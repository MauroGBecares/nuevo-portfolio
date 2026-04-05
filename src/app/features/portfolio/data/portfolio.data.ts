import { Experience, LocalizedText, Metric, Project, SkillCategory } from '../models/portfolio.models';

export const HEADLINE = 'Mauro Becares';

export const ROLE: LocalizedText = {
  es: 'Desarrollador .NET orientado a construir soluciones escalables y de alto impacto',
  en: '.NET Developer focused on building scalable, high-impact solutions'
};

export const NAVIGATION = {
  about: { es: 'Sobre mi', en: 'About' },
  skills: { es: 'Skills', en: 'Skills' },
  experience: { es: 'Experiencia', en: 'Experience' },
  projects: { es: 'Proyectos', en: 'Projects' },
  contact: { es: 'Contacto', en: 'Contact' }
};

export const HERO = {
  eyebrow: { es: 'Portfolio profesional', en: 'Professional portfolio' },
  intro: {
    es: 'Tecnico Universitario en Programacion por la UTN FRRO. Desarrollo soluciones .NET para sistemas de transporte, automatizacion de procesos y productos web orientados a negocio.',
    en: 'Technical University Programmer from UTN FRSN. I build .NET solutions for transportation systems, process automation, and business-focused web products.'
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
    value: '+10',
    label: { es: 'Participacion en proyectos', en: 'Project participations' }
  },
  {
    value: '100%',
    label: { es: 'Compromiso con calidad de codigo', en: 'Commitment to code quality' }
  }
];

export const ABOUT = {
  title: { es: 'Sobre mi', en: 'About me' },
  paragraphA: {
    es: 'Trabajo como Fullstack Developer .NET con foco fuerte en backend, arquitectura limpia y mantenibilidad. Participo en sistemas de gestion y diagramacion para transporte publico, combinando tecnologia legacy con soluciones modernas.',
    en: 'I work as a .NET Fullstack Developer with a strong backend focus on clean architecture and maintainability. I contribute to transport management and planning systems, combining legacy technology with modern solutions.'
  },
  paragraphB: {
    es: 'Disfruto resolver problemas reales con codigo claro y escalable. Tambien realizo proyectos freelance con Angular y automatizaciones con n8n para mejorar procesos y reducir tareas repetitivas.',
    en: 'I enjoy solving real-world problems with clear and scalable code. I also build freelance Angular projects and n8n automations to streamline processes and reduce repetitive tasks.'
  }
};

export const SKILLS: SkillCategory[] = [
  {
    title: { es: 'Backend', en: 'Backend' },
    technologies: [
      { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
      { name: '.NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
      { name: 'ASP.NET MVC', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: 'ASP.NET Web API', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: 'WebForms', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'C', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' }
    ]
  },
  {
    title: { es: 'Frontend', en: 'Frontend' },
    technologies: [
      { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'jQuery', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jquery/jquery-original.svg' },
      { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' }
    ]
  },
  {
    title: { es: 'Datos y cloud', en: 'Data and cloud' },
    technologies: [
      {
        name: 'SQL Server',
        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg'
      },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'SQLite', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
      { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' }
    ]
  },
  {
    title: { es: 'Otras herramientas', en: 'Other tools' },
    technologies: [
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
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
    period: { es: 'Noviembre 2025 - Actualidad', en: 'November 2025 - Present' },
    company: 'Efisat+',
    role: 'Fullstack Developer .NET',
    highlights: [
      {
        es: 'Desarrollo y mantenimiento de sistemas de gestion y diagramacion de transporte urbano e interurbano.',
        en: 'Development and maintenance of urban and interurban transport management and planning systems.'
      },
      {
        es: 'Implementacion de interfaces en ASPX para aplicaciones legacy y Angular para nuevos modulos.',
        en: 'Interface implementation in ASPX for legacy applications and Angular for modern modules.'
      },
      {
        es: 'Integracion de WebSockets para monitoreo de flota y geolocalizacion en tiempo real.',
        en: 'WebSocket integration for fleet monitoring and real-time geolocation.'
      },
      {
        es: 'Trabajo colaborativo en Azure DevOps aplicando buenas practicas de desarrollo.',
        en: 'Collaborative delivery with Azure DevOps following strong engineering practices.'
      }
    ]
  },
  {
    period: { es: 'Febrero 2024 - Noviembre 2025', en: 'February 2024 - November 2025' },
    company: 'Autoelevadores Silcar S.R.L',
    role: 'Fullstack Developer .NET',
    highlights: [
      {
        es: 'Desarrollo de un sistema de gestion interno en ASP.NET MVC y SQL Server.',
        en: 'Development of an internal management platform using ASP.NET MVC and SQL Server.'
      },
      {
        es: 'Migracion progresiva desde Visual FoxPro hacia una arquitectura moderna en .NET.',
        en: 'Progressive migration from Visual FoxPro to a modern .NET architecture.'
      },
      {
        es: 'Diseno de interfaces responsivas con HTML, CSS, jQuery y Bootstrap.',
        en: 'Responsive interface design using HTML, CSS, jQuery, and Bootstrap.'
      },
      {
        es: 'Aplicacion de principios SOLID y separacion de responsabilidades en capas de negocio.',
        en: 'Applied SOLID principles and clear separation of concerns in business layers.'
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    name: 'Baldur Group',
    description: {
      es: 'Sitio corporativo para recursos humanos y control documental, con experiencia orientada a conversion y canal de contacto profesional.',
      en: 'Corporate website for HR and document control services, designed for conversion and professional lead capture.'
    },
    stack: 'React, TypeScript, SCSS, .NET Minimal API',
    website: 'https://www.baldurgroup.com/',
    repository: 'https://github.com/MauroGBecares/Baldur-page',
    extraRepository: 'https://github.com/MauroGBecares/minimal-api-send-email'
  },
  {
    name: 'Electricista',
    description: {
      es: 'Landing de servicios tecnicos con foco mobile-first y estructura de contenido para captar clientes.',
      en: 'Technical services landing page built mobile-first with content structure focused on customer conversion.'
    },
    stack: 'JavaScript, HTML, CSS',
    website: 'https://electricistaedgardo.com/',
    repository: 'https://github.com/MauroGBecares/pagina-electricista'
  },
  {
    name: 'Melodify',
    description: {
      es: 'API en .NET para compra y consulta de albumes musicales, desarrollada en equipo con enfoque en escalabilidad.',
      en: '.NET API for purchasing and browsing music albums, built collaboratively with scalability in mind.'
    },
    stack: 'ASP.NET Web API, C#, SQL, JWT',
    repository: 'https://github.com/marianocastellielias/Melodify'
  },
  {
    name: 'Autoservicio Veterinaria',
    description: {
      es: 'Sistema de administracion para ventas por autoservicio, base importante en mi evolucion como desarrollador.',
      en: 'Self-service sales administration system, one of the foundational projects in my developer journey.'
    },
    stack: 'C#, WinForms, SQL',
    repository: 'https://github.com/MauroGBecares/Autoservicio-Veterinaria'
  }
];

export const LABELS = {
  stackTitle: { es: 'Stack tecnico', en: 'Tech stack' },
  stackSubtitle: { es: 'Tecnologias con las que trabajo a diario', en: 'Technologies I use day to day' },
  experienceTitle: { es: 'Experiencia', en: 'Experience' },
  projectsTitle: { es: 'Proyectos destacados', en: 'Featured projects' },
  contactTitle: { es: 'Contacto', en: 'Contact' },
  contactDescription: {
    es: 'Si queres sumar un perfil .NET a tu equipo o colaborar en un proyecto, escribime por alguno de estos canales.',
    en: 'If you need a .NET profile for your team or want to collaborate, feel free to reach out through any of these channels.'
  },
  website: { es: 'Sitio', en: 'Live site' },
  repository: { es: 'Repositorio', en: 'Repository' },
  contactApi: { es: 'API contacto', en: 'Contact API' }
};

export const CONTACT_LINKS = {
  email: 'mailto:maurobecares26@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mauro-b%C3%A9cares-b4a145253/',
  github: 'https://github.com/MauroGBecares'
};

export const LOCATION = 'Rosario, Santa Fe, Argentina';
export const STATUS = '.NET + Angular + Azure';
