/* =========================================================
   TRANSLATIONS (FR / EN)
========================================================= */
const translations = {
  fr: {
    'page.title': 'Ismail Ezzyani — Développeur Full Stack',

    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.education': 'Formation',
    'nav.contact': 'Contact',

    'hero.status': 'Ouvert aux opportunités',
    'hero.eyebrow': "👋 Bonjour, je m'appelle",
    'hero.role': 'Développeur Full Stack',
    'hero.bio': "Je conçois et développe des applications web fiables et orientées utilisateur, du back-end à l'interface. Passionné par les architectures propres, les API REST et les projets qui ont un impact réel.",
    'hero.cta.projects': 'Voir mes projets',
    'hero.cta.cv': 'Télécharger mon CV',
    'hero.meta.loc': 'Salé, Maroc',
    'hero.meta.time': 'Heure locale',

    'about.tag': '01 — À propos',
    'about.title': 'Qui suis-je ?',
    'about.p1': "Je suis <strong>Ismail Ezzyani</strong>, développeur full stack basé à Salé, Maroc. Je me spécialise dans la conception d'applications web complètes, avec une attention particulière portée à la qualité du code, à l'expérience utilisateur et à la fiabilité des systèmes que je livre.",
    'about.p2': "Mon parcours m'a permis de toucher à l'ensemble du cycle de vie d'un projet : cadrage, développement back-end et front-end, conception d'API REST, tests, déploiement et documentation. J'ai notamment construit une plateforme bancaire multi-devises (<strong>P.R.A.C</strong>), un SaaS restaurant (<strong>TableGift</strong>) et une équipe d'agents IA locaux (<strong>AI Dev Squad</strong>) — trois projets qui couvrent fintech, produit et IA.",
    'about.p3': "En dehors du code, je m'intéresse à l'architecture logicielle, aux outils d'automatisation et à tout ce qui permet de construire des produits utiles et bien pensés.",
    'about.stat1.label': 'Projets publiés',
    'about.stat2.label': 'Technologies',
    'about.stat3.label': 'Langues parlées',
    'about.stat4.label': 'Années de formation',
    'about.loc.label': 'Localisation',
    'about.loc.value': 'Hay Salam, Salé, Maroc',
    'about.edu.label': 'Formation',
    'about.edu.value': 'Technicien Spécialisé Développement Informatique',
    'about.status.label': 'Statut',
    'about.status.value': 'Ouvert aux opportunités',
    'about.lang.label': 'Langues',
    'about.lang.value': 'Français, Anglais, Arabe',

    'skills.tag': '02 — Compétences',
    'skills.title': 'Ce que je maîtrise',
    'skills.subtitle': 'Des outils choisis pour livrer des produits fiables.',
    'skills.g1': 'Back-end',
    'skills.g2': 'Front-end',
    'skills.g3': 'Outils & DevOps',
    'skills.g4': 'IA & Sécurité',

    'exp.tag': '03 — Expérience',
    'exp.title': 'Parcours professionnel',
    'exp.job': 'Développeur Full Stack — Stagiaire',
    'exp.date': '2 mois',
    'exp.desc': "Développement du plugin WordPress/WooCommerce officiel Manajeni Connector : connexion à l'API Manajeni (catalogue, commandes, réservations), shortcode recrutement pour afficher les offres d'emploi avec recherche et pagination, mode développement avec client simulé, et documentation technique.",

    'proj.tag': '04 — Projets',
    'proj.title': 'Sélection de projets',
    'proj.subtitle': 'Quelques projets concrets qui montrent ma façon de travailler.',
    'proj.featured.title': 'Projets à la une',
    'proj.more.title': 'Autres projets',
    'proj.all': 'Voir tous les dépôts GitHub →',
    'proj.view': 'Voir sur GitHub',

    'badge.solo': 'Solo',
    'badge.team': 'Équipe',
    'badge.pilot': 'Pilot-ready',
    'badge.mvp': 'MVP',
    'badge.prod': 'Production',

    'proj.1.title': 'TableGift — Scan-me',
    'proj.1.desc': "Plateforme SaaS complète pour restaurant : QR sur table, menu multilingue avec IA, paiement à table, gift welcome OTP, feedback, wallet client, referral et dashboard manager. Trois interfaces (client, staff, admin), sécurité RLS, jobs de fond et suite Playwright.",

    'proj.2.title': 'P.R.A.C — Banque multi-devises',
    'proj.2.desc': "Plateforme bancaire multi-devises avec « conversion invisible » : wallet USD/EUR/GBP, virements P2P avec vérification RIB, conversion atomique, Stripe Connect Express, 2FA TOTP, rate limiting exponentiel, backups automatisés et CI/CD.",

    'proj.3.title': 'School Management System',
    'proj.3.desc': "Application full-stack de gestion scolaire avec trois rôles (Étudiant, Enseignant, Admin) : inscriptions en 2 étapes, notes, moyennes pondérées, promotion idempotente, emplois du temps et notifications. JWT, rôles isolés et suite pytest.",

    'proj.4.title': 'AI Dev Squad — team-agents',
    'proj.4.desc': "Équipe d'agents IA locale et offline qui planifie, code, review et livre des projets dans n'importe quel langage. Cinq agents spécialisés : Architect, Interface Dev, Core & Systems, QA & Reviewer, Build & Run. Workspace réel avec apply de diff, terminal et export ZIP.",

    'proj.5.title': 'Mentor — Coach musical',
    'proj.5.desc': "Application web temps réel qui écoute l'instrument via le microphone, détecte la hauteur (YIN), suit une partition et affiche un feedback vert/rouge en direct. Gamification : étoiles, XP, streak et 20–30 morceaux.",

    'proj.6.title': 'Manajeni Connector',
    'proj.6.desc': "Plugin WordPress/WooCommerce officiel qui connecte WordPress à l'écosystème Manajeni : catalogue, commandes, réservations et synchronisation. Shortcode recrutement pour afficher les offres d'emploi avec recherche et pagination.",

    'proj.7.title': 'Wealthome',
    'proj.7.desc': "Système de gestion immobilière premium : landing page, filtres dynamiques, système d'enquête, dashboard admin avec gestion des propriétés et statuts, API interne sécurisée par PDO et bcrypt.",

    'edu.tag': '05 — Formation',
    'edu.title': 'Mon parcours académique',
    'edu.1.title': 'Technicien Spécialisé Développement Informatique',
    'edu.1.desc': "Formation approfondie en développement full-stack : algorithmique, bases de données, architectures web, API REST, frameworks front-end et back-end, gestion de version avec Git et méthodologies agiles.",
    'edu.2.title': 'Formation en Logistique',
    'edu.2.desc': "Découverte des processus logistiques, de la gestion des flux et de l'organisation opérationnelle. Une expérience qui m'a apporté rigueur et compréhension des enjeux business.",
    'edu.3.title': 'Baccalauréat — Sciences Physiques',
    'edu.3.desc': "Formation scientifique axée sur la logique, la résolution de problèmes et la rigueur analytique — des bases qui m'accompagnent encore aujourd'hui dans le développement logiciel.",

    'contact.tag': '06 — Contact',
    'contact.title': 'Travaillons ensemble',
    'contact.text': "Je suis actuellement ouvert aux opportunités en tant que développeur full stack. N'hésitez pas à me contacter pour discuter d'un projet, d'un poste ou simplement pour échanger.",
    'contact.email': 'Envoyer un email',
    'contact.github': 'Voir mon GitHub',
    'contact.loc': 'Hay Salam, Salé, Maroc',

    'footer.rights': 'Ismail Ezzyani — Tous droits réservés.',
    'footer.note': 'Développé avec ❤️ par Ismail Ezzyani.'
  },

  en: {
    'page.title': 'Ismail Ezzyani — Full Stack Developer',

    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.education': 'Education',
    'nav.contact': 'Contact',

    'hero.status': 'Open to opportunities',
    'hero.eyebrow': "👋 Hi, I'm",
    'hero.role': 'Full Stack Developer',
    'hero.bio': "I design and build reliable, user-oriented web applications, from back-end to interface. Passionate about clean architectures, REST APIs and projects with real impact.",
    'hero.cta.projects': 'View my projects',
    'hero.cta.cv': 'Download my CV',
    'hero.meta.loc': 'Salé, Morocco',
    'hero.meta.time': 'Local time',

    'about.tag': '01 — About',
    'about.title': 'Who am I?',
    'about.p1': "I'm <strong>Ismail Ezzyani</strong>, a full stack developer based in Salé, Morocco. I specialize in building complete web applications, with a strong focus on code quality, user experience and the reliability of the systems I deliver.",
    'about.p2': "My background has let me touch every stage of a project's lifecycle: scoping, back-end and front-end development, REST API design, testing, deployment and documentation. I've built a multi-currency banking platform (<strong>P.R.A.C</strong>), a restaurant SaaS (<strong>TableGift</strong>), and a local AI agent team (<strong>AI Dev Squad</strong>) — three projects spanning fintech, product and AI.",
    'about.p3': "Outside of code, I'm interested in software architecture, automation tools and everything that helps build useful, well-thought-out products.",
    'about.stat1.label': 'Published projects',
    'about.stat2.label': 'Technologies',
    'about.stat3.label': 'Languages spoken',
    'about.stat4.label': 'Years of training',
    'about.loc.label': 'Location',
    'about.loc.value': 'Hay Salam, Salé, Morocco',
    'about.edu.label': 'Education',
    'about.edu.value': 'Specialized Technician in IT Development',
    'about.status.label': 'Status',
    'about.status.value': 'Open to opportunities',
    'about.lang.label': 'Languages',
    'about.lang.value': 'French, English, Arabic',

    'skills.tag': '02 — Skills',
    'skills.title': 'What I work with',
    'skills.subtitle': 'Tools chosen to ship reliable products.',
    'skills.g1': 'Back-end',
    'skills.g2': 'Front-end',
    'skills.g3': 'Tools & DevOps',
    'skills.g4': 'AI & Security',

    'exp.tag': '03 — Experience',
    'exp.title': 'Professional background',
    'exp.job': 'Full Stack Developer — Intern',
    'exp.date': '2 months',
    'exp.desc': "Developed the official Manajeni Connector WordPress/WooCommerce plugin: API connection to Manajeni (catalog, orders, reservations), recruitment shortcode to display job offers with search and pagination, development mode with mock client, and technical documentation.",

    'proj.tag': '04 — Projects',
    'proj.title': 'Selected projects',
    'proj.subtitle': 'A few concrete projects that show how I work.',
    'proj.featured.title': 'Featured projects',
    'proj.more.title': 'More projects',
    'proj.all': 'View all GitHub repositories →',
    'proj.view': 'View on GitHub',

    'badge.solo': 'Solo',
    'badge.team': 'Team',
    'badge.pilot': 'Pilot-ready',
    'badge.mvp': 'MVP',
    'badge.prod': 'Production',

    'proj.1.title': 'TableGift — Scan-me',
    'proj.1.desc': "Complete restaurant SaaS platform: QR on table, multilingual AI menu, pay at table, OTP welcome gift, feedback, customer wallet, referral and manager dashboard. Three interfaces (customer, staff, admin), RLS security, background jobs and Playwright suite.",

    'proj.2.title': 'P.R.A.C — Multi-currency banking',
    'proj.2.desc': "Multi-currency banking platform with 'invisible conversion': USD/EUR/GBP wallets, P2P transfers with RIB verification, atomic conversion, Stripe Connect Express, TOTP 2FA, exponential rate limiting, automated backups and CI/CD.",

    'proj.3.title': 'School Management System',
    'proj.3.desc': "Full-stack school management app with three roles (Student, Teacher, Admin): 2-step registration, grades, weighted averages, idempotent promotion, timetables and notifications. JWT, isolated roles and pytest suite.",

    'proj.4.title': 'AI Dev Squad — team-agents',
    'proj.4.desc': "Local, offline AI agent team that plans, codes, reviews and ships projects in any language. Five specialized agents: Architect, Interface Dev, Core & Systems, QA & Reviewer, Build & Run. Real workspace with diff apply, terminal and ZIP export.",

    'proj.5.title': 'Mentor — Music practice coach',
    'proj.5.desc': "Real-time web app that listens to the instrument via microphone, detects note pitch (YIN), follows a score and shows live green/red feedback. Gamification: stars, XP, streak and 20–30 built-in songs.",

    'proj.6.title': 'Manajeni Connector',
    'proj.6.desc': "Official WordPress/WooCommerce plugin connecting WordPress to the Manajeni ecosystem: catalog, orders, reservations and data sync. Recruitment shortcode to display job offers with search and pagination.",

    'proj.7.title': 'Wealthome',
    'proj.7.desc': "Premium real estate management system: landing page, dynamic filters, inquiry system, admin dashboard with property and status management, internal API secured with PDO and bcrypt.",

    'edu.tag': '05 — Education',
    'edu.title': 'My academic background',
    'edu.1.title': 'Specialized Technician in IT Development',
    'edu.1.desc': "In-depth full-stack development training: algorithms, databases, web architectures, REST APIs, front-end and back-end frameworks, Git version control and agile methodologies.",
    'edu.2.title': 'Logistics Training',
    'edu.2.desc': "Introduction to logistics processes, flow management and operational organization. An experience that gave me rigor and an understanding of business challenges.",
    'edu.3.title': 'Baccalaureate — Physical Sciences',
    'edu.3.desc': "Science-focused education built on logic, problem-solving and analytical rigor — foundations that still guide me today in software development.",

    'contact.tag': '06 — Contact',
    'contact.title': "Let's work together",
    'contact.text': "I'm currently open to opportunities as a full stack developer. Feel free to reach out to discuss a project, a role or just to chat.",
    'contact.email': 'Send an email',
    'contact.github': 'View my GitHub',
    'contact.loc': 'Hay Salam, Salé, Morocco',

    'footer.rights': 'Ismail Ezzyani — All rights reserved.',
    'footer.note': 'Built with ❤️ by Ismail Ezzyani.'
  }
};

/* =========================================================
   LOCAL CLOCK — declared BEFORE setLanguage() runs.
   (Fixes the "Cannot access 'clockEl' before initialization"
   crash that was killing the theme toggle.)
========================================================= */
const clockEl = document.getElementById('local-time');

function updateClock() {
  if (!clockEl) return;
  const lang = document.documentElement.lang === 'en' ? 'en-GB' : 'fr-FR';
  try {
    clockEl.textContent = new Intl.DateTimeFormat(lang, {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Casablanca'
    }).format(new Date());
  } catch (e) {
    clockEl.textContent = '';
  }
}

/* =========================================================
   LANGUAGE SWITCHER
========================================================= */
const langToggle = document.getElementById('lang-toggle');

function setLanguage(lang) {
  const dict = translations[lang] || translations.fr;

  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] === undefined) return;

    if (el.tagName === 'TITLE') {
      el.textContent = dict[key];
    } else {
      el.innerHTML = dict[key];
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === 'fr' ? 'EN' : 'FR';
    langToggle.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
  }

  updateClock();
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const current = document.documentElement.lang === 'en' ? 'en' : 'fr';
    setLanguage(current === 'fr' ? 'en' : 'fr');
  });
}

setLanguage(localStorage.getItem('lang') || 'fr');

/* =========================================================
   THEME TOGGLE
========================================================= */
const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

/* =========================================================
   MOBILE MENU
========================================================= */
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.classList.remove('open');
    });
  });
}

/* =========================================================
   NAVBAR SCROLL STATE
========================================================= */
const navbar = document.getElementById('navbar');

function updateNavbar() {
  if (!navbar) return;
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

/* =========================================================
   ACTIVE NAV LINK ON SCROLL
========================================================= */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  let currentId = '';

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) currentId = section.id;
  });

  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();

/* =========================================================
   SCROLL PROGRESS BAR
========================================================= */
const progress = document.getElementById('scroll-progress');

function updateProgress() {
  if (!progress) return;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  const p = h > 0 ? (window.scrollY / h) * 100 : 0;
  progress.style.width = p + '%';
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

/* Clock ticks every 30 s */
setInterval(updateClock, 30000);

/* =========================================================
   SCROLL REVEAL
========================================================= */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

/* =========================================================
   BACK TO TOP
========================================================= */
const backToTop = document.getElementById('back-to-top');

function updateBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 500) backToTop.classList.add('visible');
  else backToTop.classList.remove('visible');
}

window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =========================================================
   YEAR IN FOOTER
========================================================= */
const yearSpan = document.getElementById('year');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();