/* ==========================================================================
   Portfolio — Jason Alexander Castillo Rojas
   Internacionalización (Español / English)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "portfolio-lang";
  const DEFAULT_LANG = "es";

  const i18n = {
    es: {
      "meta.title": "Jason Alexander Castillo Rojas · Desarrollador Backend (.NET)",
      "meta.description": "Portafolio de Jason Alexander Castillo Rojas — Desarrollador Backend .NET y C#. Disponible para freelance y trabajo remoto.",

      "nav.projects": "Proyectos",
      "nav.experience": "Experiencia",
      "nav.contact": "Contacto",

      "hero.title": "Hola, soy Jason Alexander<br />Castillo Rojas",
      "hero.tagline": "Desarrollador backend enfocado en aplicaciones web escalables con C#, .NET y Entity Framework, apoyadas en bases de datos SQL. Con experiencia en contabilidad y finanzas que me permite entender procesos de negocio y traducirlos en soluciones tecnológicas eficientes.",
      "hero.actions.projects": "Ver proyectos",
      "hero.actions.contact": "Contáctame",
      "hero.actions.cv": "Descargar CV",
      "hero.actions.cv.href": "cv/CV-Jason-Alexander-Castillo.pdf",
      "hero.status": "Disponible para trabajo remoto y freelance · Colombia / Europa",

      "skills.sub": "Tecnologías y herramientas que uso día a día.",
      "skills.data.title": "Datos",
      "skills.frontend.title": "Frontend (integración)",
      "skills.quality.title": "Calidad y otras",
      "skills.backend.i6": "Docker (básico)",
      "skills.data.i1": "Consultas y migraciones EF",
      "skills.data.i2": "Modelado de datos",
      "skills.data.i3": "Transacciones",

      "projects.title": "Proyectos",
      "projects.sub": "Proyectos completos con backend en .NET 8, arquitectura limpia y frontend en React.",
      "lp.tag": "Proyecto destacado · .NET 8 + React",
      "lp.desc": "Plataforma para gestionar campañas de marketing, landing pages y los leads que llegan desde sus formularios, con un pequeño CRM para que los asesores sigan cada contacto. API REST en .NET 8 con arquitectura limpia y CQRS, y una interfaz web en React con landing pública y panel de gestión por roles.",
      "lp.why.title": "¿Por qué este proyecto?",
      "lp.why.body": "Quería construir de principio a fin un sistema como los que se usan en empresas reales: un formulario público que capta clientes potenciales, un aviso por email a los asesores y un panel donde cada rol ve y hace solo lo que le corresponde. Lo traté como un producto: con seguridad, pruebas automatizadas, integración continua y despliegue con Docker.",
      "lp.backend.i1": "Clean Architecture (Domain, Application, Contracts, Persistence, Api) con CQRS y MediatR",
      "lp.backend.i2": "JWT con refresh tokens rotados, bloqueo por intentos fallidos y API key para los formularios públicos",
      "lp.backend.i3": "4 roles (Admin, Manager, Designer, Agent) con políticas de autorización por endpoint",
      "lp.backend.i4": "Máquina de estados para los leads, con historial de gestiones y asignación a asesores",
      "lp.backend.i5": "Minimal APIs con Carter, validación con FluentValidation y patrón Result mapeado a códigos HTTP",
      "lp.backend.i6": "Rate limiting, avisos por email (SMTP) y validación de imágenes sin librerías externas",
      "lp.frontend.i1": "Landing pública que dibuja su formulario a partir de un esquema JSON guardado en la API",
      "lp.frontend.i2": "Panel de gestión con login JWT y renovación automática del token",
      "lp.frontend.i3": "Editor de formularios con vista previa en vivo",
      "lp.frontend.i4": "Gestión de leads: filtros, ficha, historial, cambios de estado y asignación",
      "lp.frontend.i5": "Rutas protegidas por rol: cada usuario ve solo lo que la API le permite",
      "lp.frontend.i6": "TanStack Query para datos del servidor y pruebas con Vitest y Testing Library",
      "lp.list.i1": "188 pruebas automatizadas en el backend (unitarias e integración) con ~93 % de cobertura",
      "lp.list.i2": "Integración continua con GitHub Actions para la API y el frontend en cada push",
      "lp.list.i3": "Arranque con Docker Compose (API + SQL Server) y datos de ejemplo para probarlo en minutos",
      "featured.tag": "Proyecto destacado · Backend .NET",
      "featured.desc": "Plataforma web para la gestión de eventos de danza cultural en Bogotá. Sistema completo con autenticación JWT, control de roles (Admin, Gestor y Grupo), inscripciones a eventos, gestión de grupos y participantes, comentarios, categorías y localidades. Backend construido con arquitectura limpia en capas.",
      "featured.why.title": "¿Por qué este proyecto?",
      "featured.why.body": "Es mi proyecto de tesis en Ingeniería de Sistemas (UNAD). Nació del interés por dar visibilidad a los grupos de danza folclórica y cultural de Bogotá, que organizan y promocionan sus eventos de forma dispersa. Quería un sistema donde un administrador publique eventos, los grupos se inscriban y los gestores administren participantes e inscripciones, todo con roles y seguridad reales. No es solo un ejercicio académico: es una plataforma que resuelve un problema concreto de mi ciudad.",
      "featured.backend.i1": "Arquitectura limpia en capas (Domain, Application, Infrastructure, Transversal y WebApi)",
      "featured.backend.i2": "Auth JWT con ASP.NET Core Identity y roles personalizados (Admin, Gestor, Grupo)",
      "featured.backend.i3": "EF Core con migraciones y seeding de datos de referencia (localidades, categorías, tipos de evento)",
      "featured.backend.i4": "Repositorio genérico e inyección de dependencias organizada por capa",
      "featured.backend.i5": "9 controllers REST: Auth, Users, Events, EventTypes, Groups, Participants, Inscriptions, Categories y Localities",
      "featured.backend.i6": "Documentación con Swagger / OpenAPI",
      "featured.frontend.i1": "SPA con Vite, React Router v6 y Axios",
      "featured.frontend.i2": "Interceptor de JWT para peticiones autenticadas",
      "featured.frontend.i3": "Rutas protegidas por rol (Admin / Gestor / Grupo)",
      "featured.frontend.i4": "Vistas por rol: dashboard, CRUD de eventos, inscripciones, grupos, usuarios",
      "featured.frontend.i5": "Página pública de eventos con detalle e inscripción",
      "featured.frontend.i6": "Tipos TypeScript alineados con los DTOs del backend",
      "featured.list.i1": "Proyecto de tesis — Ingeniería en Sistemas (UNAD)",
      "featured.list.i2": "Backend y frontend desplegables por separado, con proxy de desarrollo en Vite",

      "experience.title": "Experiencia",
      "experience.sub": "Más de 3 años como desarrollador .NET, con una base previa en procesos de negocio.",
      "experience.finanzauto.title": "Desarrollador Junior — Finanzauto S.A.",
      "experience.finanzauto.period": "Oct 2024 · Dic 2025",
      "experience.finanzauto.desc": "Desarrollo y mantenimiento de APIs REST con C#, .NET, Entity Framework y SQL Server. Creación de endpoints e integración con APIs externas. Resolución de bugs, QA y soporte técnico. Uso de Docker para entornos y despliegues.",
      "experience.sinco.title": "Desarrollador Junior — Sinco ERP",
      "experience.sinco.period": "Feb 2022 · Ene 2024",
      "experience.sinco.desc": "Desarrollo y mantenimiento de aplicaciones web con Entity Framework, SQL y C#. Construcción de arquitecturas robustas para aplicaciones web.",
      "experience.prev.title": "Experiencia previa — Facturación médica y procesos administrativos",
      "experience.prev.period": "2016 · 2021 · IQ Outsourcing y Carvajal S.A.",
      "experience.prev.desc": "Gestión y control de calidad de cuentas médicas (manuales ISS y SOAT), análisis de glosas y manejo de OnBase. Me dio una base sólida en procesos de negocio y calidad de datos.",

      "contact.title": "Contacto",
      "contact.intro": "¿Necesitas una API, mantener un sistema .NET o reforzar tu equipo? Hablemos.",
      "contact.email": "Escríbeme",
      "contact.wa.href": "https://wa.me/34634054360?text=Hola%20Alexander%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20contigo",
      "contact.badge.i1": "Valencia, España · Remoto",
      "contact.badge.i2": "Español · Nativo",

      "footer.role": "Desarrollador Backend .NET"
    },

    en: {
      "meta.title": "Jason Alexander Castillo Rojas · Backend Developer (.NET)",
      "meta.description": "Portfolio of Jason Alexander Castillo Rojas — Backend .NET and C# Developer. Available for freelance and remote work.",

      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.contact": "Contact",

      "hero.title": "Hi, I'm Jason Alexander<br />Castillo Rojas",
      "hero.tagline": "Backend developer focused on scalable web applications with C#, .NET and Entity Framework, backed by SQL databases. With experience in accounting and finance that lets me understand business processes and turn them into efficient technical solutions.",
      "hero.actions.projects": "View projects",
      "hero.actions.contact": "Contact me",
      "hero.actions.cv": "Download CV",
      "hero.actions.cv.href": "cv/CV-Jason-Alexander-Castillo-EN.pdf",
      "hero.status": "Open to remote and freelance work · Colombia / Europe",

      "skills.sub": "Technologies and tools I use every day.",
      "skills.data.title": "Data",
      "skills.frontend.title": "Frontend (integration)",
      "skills.quality.title": "Quality & other",
      "skills.backend.i6": "Docker (basic)",
      "skills.data.i1": "EF queries & migrations",
      "skills.data.i2": "Data modeling",
      "skills.data.i3": "Transactions",

      "projects.title": "Projects",
      "projects.sub": "Complete projects with a .NET 8 backend, clean architecture and a React frontend.",
      "lp.tag": "Featured project · .NET 8 + React",
      "lp.desc": "Platform for managing marketing campaigns, landing pages and the leads that come in through their forms, with a small CRM so sales agents can follow up on every contact. A .NET 8 REST API with clean architecture and CQRS, plus a React web app with a public landing page and a role-based management panel.",
      "lp.why.title": "Why this project?",
      "lp.why.body": "I wanted to build, end to end, the kind of system real companies use: a public form that captures prospects, an email alert to the sales agents, and a panel where each role sees and does only what it should. I treated it as a product, with security, automated tests, continuous integration and Docker deployment.",
      "lp.backend.i1": "Clean Architecture (Domain, Application, Contracts, Persistence, Api) with CQRS and MediatR",
      "lp.backend.i2": "JWT with rotated refresh tokens, lockout after failed attempts and an API key for public forms",
      "lp.backend.i3": "4 roles (Admin, Manager, Designer, Agent) with per-endpoint authorization policies",
      "lp.backend.i4": "State machine for leads, with follow-up history and agent assignment",
      "lp.backend.i5": "Minimal APIs with Carter, FluentValidation and a Result pattern mapped to HTTP status codes",
      "lp.backend.i6": "Rate limiting, email alerts (SMTP) and image validation without external libraries",
      "lp.frontend.i1": "Public landing page that renders its form from a JSON schema stored in the API",
      "lp.frontend.i2": "Management panel with JWT login and automatic token renewal",
      "lp.frontend.i3": "Form builder with live preview",
      "lp.frontend.i4": "Lead management: filters, detail view, history, status changes and assignment",
      "lp.frontend.i5": "Role-protected routes: each user sees only what the API allows",
      "lp.frontend.i6": "TanStack Query for server data, tested with Vitest and Testing Library",
      "lp.list.i1": "188 automated backend tests (unit and integration) with ~93% line coverage",
      "lp.list.i2": "Continuous integration with GitHub Actions for the API and the frontend on every push",
      "lp.list.i3": "Runs with Docker Compose (API + SQL Server) and sample data to try it in minutes",
      "featured.tag": "Featured project · .NET Backend",
      "featured.desc": "Web platform for managing cultural dance events in Bogotá. A complete system with JWT authentication, role control (Admin, Manager, and Group), event registrations, management of groups and participants, comments, categories, and localities. Backend built with clean layered architecture.",
      "featured.why.title": "Why this project?",
      "featured.why.body": "It is my thesis project for a Systems Engineering degree (UNAD). It was born from an interest in giving visibility to the folk and cultural dance groups of Bogotá, who organize and promote their events in a scattered way. I wanted a system where an administrator publishes events, groups register, and managers administer participants and registrations, all with real roles and security. It's not just an academic exercise: it's a platform that solves a concrete problem in my city.",
      "featured.backend.i1": "Clean layered architecture (Domain, Application, Infrastructure, Transversal and WebApi)",
      "featured.backend.i2": "JWT authentication with ASP.NET Core Identity and custom roles (Admin, Manager, Group)",
      "featured.backend.i3": "EF Core with migrations and reference data seeding (localities, categories, event types)",
      "featured.backend.i4": "Generic repository and dependency injection organized by layer",
      "featured.backend.i5": "9 REST controllers: Auth, Users, Events, EventTypes, Groups, Participants, Inscriptions, Categories and Localities",
      "featured.backend.i6": "Documentation with Swagger / OpenAPI",
      "featured.frontend.i1": "SPA with Vite, React Router v6 and Axios",
      "featured.frontend.i2": "JWT interceptor for authenticated requests",
      "featured.frontend.i3": "Role-protected routes (Admin / Manager / Group)",
      "featured.frontend.i4": "Role-based views: dashboard, event CRUD, registrations, groups, users",
      "featured.frontend.i5": "Public events page with detail and registration",
      "featured.frontend.i6": "TypeScript types aligned with the backend DTOs",
      "featured.list.i1": "Thesis project — Systems Engineering (UNAD)",
      "featured.list.i2": "Separately deployable backend and frontend, with a Vite dev proxy",

      "experience.title": "Experience",
      "experience.sub": "3+ years as a .NET developer, with a prior background in business processes.",
      "experience.finanzauto.title": "Junior Developer — Finanzauto S.A.",
      "experience.finanzauto.period": "Oct 2024 · Dec 2025",
      "experience.finanzauto.desc": "Development and maintenance of REST APIs with C#, .NET, Entity Framework and SQL Server. Creation of endpoints and integration with external APIs. Bug fixing, QA and technical support. Use of Docker for environments and deployments.",
      "experience.sinco.title": "Junior Developer — Sinco ERP",
      "experience.sinco.period": "Feb 2022 · Jan 2024",
      "experience.sinco.desc": "Development and maintenance of web applications with Entity Framework, SQL and C#. Building robust architectures for web applications.",
      "experience.prev.title": "Earlier experience — Medical billing and administrative processes",
      "experience.prev.period": "2016 · 2021 · IQ Outsourcing and Carvajal S.A.",
      "experience.prev.desc": "Management and quality control of medical billing (ISS and SOAT fee schedules), claim discrepancy analysis and OnBase administration. It gave me a solid grounding in business processes and data quality.",

      "contact.title": "Contact",
      "contact.intro": "Need an API, help maintaining a .NET system or an extra developer on your team? Let's talk.",
      "contact.email": "Email me",
      "contact.wa.href": "https://wa.me/34634054360?text=Hi%20Alexander%2C%20I%20saw%20your%20portfolio%20and%20I%20want%20to%20talk%20to%20you",
      "contact.badge.i1": "Valencia, Spain · Remote",
      "contact.badge.i2": "Spanish · Native",

      "footer.role": "Backend .NET Developer"
    }
  };

  let currentLang = DEFAULT_LANG;

  function applyLanguage(lang) {
    const dict = i18n[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-href]").forEach((el) => {
      const key = el.dataset.i18nHref;
      if (dict[key] !== undefined) el.setAttribute("href", dict[key]);
    });

    document.title = dict["meta.title"];
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict["meta.description"]);

    document.querySelectorAll(".lang-toggle__option[data-lang]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lang === lang);
    });
  }

  function setLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage no disponible: ignorar */
    }
    applyLanguage(lang);
  }

  function init() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      /* ignorar */
    }
    currentLang = saved && i18n[saved] ? saved : DEFAULT_LANG;

    const toggle = document.querySelector(".lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setLanguage(currentLang === "es" ? "en" : "es");
      });
    }

    applyLanguage(currentLang);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
