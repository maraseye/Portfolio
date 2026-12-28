// ─────────────────────────────────────────────────────────────
//  Tout le contenu du portfolio est ici : modifie ce fichier
//  pour changer textes, projets, compétences, liens…
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  firstName: 'Serigne',
  fullName: 'Serigne Amsatou Lo Seye',
  tag: 'SERIGNE // DOSSIER',
  role: 'DAKAR · DÉVELOPPEUR FULL-STACK',
  kicker: 'ÉTUDIANT INGÉNIEUR · ESP / UCAD',
  pitch:
    "Je conçois et déploie des applications full-stack, de l'idée jusqu'au serveur de production. Back-end solide, DevOps maîtrisé, interfaces qui ont du caractère.",
  email: 'maraseye2004@gmail.com',
  phone: '+221 77 87 76 657',
  phoneHref: 'tel:+221778776657',
  github: 'https://github.com/maraseye',
  linkedin: 'https://linkedin.com/in/maraseye',
  cv: '/piece-jointe/Mon%20CV.pdf',
  city: 'DKR',
};

export const IMAGES = {
  hero: '/images/hero.webp',
  skills: '/images/skills.webp',
  about: '/images/about.webp',
  polaroid: '/images/polaroid.webp',
  contact: '/images/contact.webp',
};

export type Project = {
  title: string; // le premier mot s'affiche en rouge
  type: string;
  description: string;
  techs: string[];
  year?: string;
  github?: string;
  demo?: string;
};

export const PROJECTS: Project[] = [
  {
    title: 'Xéétali Traçabilité sang',
    type: 'WEB APP',
    description:
      'Plateforme pour le CNTS du Sénégal : stock calculé en direct, QR codes, rôles admin / médical / donneur. 39 tests unitaires.',
    techs: ['React 19', 'FastAPI', 'SQLAlchemy', 'JWT', 'Pytest'],
    year: '2026',
  },
  {
    title: 'TranspoBot NL → SQL',
    type: 'IA',
    description:
      'Chatbot qui convertit le langage naturel en requêtes SQL pour la gestion de transport, sécurisé contre les injections SQL et de prompt.',
    techs: ['Python', 'MySQL', 'Groq LLM', 'NLP'],
    year: '2026',
  },
  {
    title: 'Campus Réseau social',
    type: 'LEAD ÉQUIPE',
    description:
      "Direction d'une équipe de 4 : coordination back-end, front-end et infrastructure Docker pour un réseau social d'établissement.",
    techs: ['Laravel 11', 'React 18', 'PostgreSQL', 'Docker', 'Redis'],
    year: '2025',
  },
  {
    title: 'α-Redis Moteur clé-valeur',
    type: 'SYSTÈME',
    description:
      'Moteur de stockage clé-valeur en mémoire écrit from scratch : tableaux dynamiques, tables de hachage, listes chaînées.',
    techs: ['C', 'Structures de données', 'Algo'],
    year: '2025',
  },
  {
    title: 'Athlé Gestion de tournoi',
    type: 'DESKTOP',
    description:
      'Gestion des participants, épreuves, classements et résultats. Modélisation de règles métier et données relationnelles.',
    techs: ['Java', 'PostgreSQL'],
  },
  {
    title: 'Bétail Vente en ligne',
    type: 'WEB APP',
    description:
      'Solution web pour organiser les ventes, suivre les transactions et centraliser les clients. Digitalisation d’un processus métier.',
    techs: ['PHP', 'MySQL', 'HTML/CSS'],
  },
  {
    title: 'RDV Administratifs',
    type: 'CONCEPTION',
    description:
      'Plateforme de prise de rendez-vous : analyse des besoins, modélisation UML et définition des parcours utilisateurs.',
    techs: ['UML', 'Merise', 'Conception'],
  },
  {
    title: 'Portfolio Personnel',
    type: 'DESIGN',
    description:
      'Ce portfolio : une interface façon menu de jeu, navigable au clavier, construite avec React, TypeScript et Motion.',
    techs: ['React', 'TypeScript', 'Motion'],
    year: '2026',
    github: 'https://github.com/maraseye',
  },
];

// Niveaux indicatifs (0-100) : ajuste-les librement.
export const SKILL_GROUPS: {
  name: string;
  skills: { name: string; level: number }[];
  extra: string[];
}[] = [
  {
    name: 'FRONT & LANGAGES',
    skills: [
      { name: 'JavaScript / React', level: 82 },
      { name: 'HTML / CSS', level: 88 },
      { name: 'Python', level: 78 },
      { name: 'Java / C', level: 72 },
    ],
    extra: ['PHP', 'TypeScript'],
  },
  {
    name: 'BACK-END & DONNÉES',
    skills: [
      { name: 'FastAPI', level: 82 },
      { name: 'Laravel', level: 74 },
      { name: 'PostgreSQL / MySQL', level: 80 },
    ],
    extra: ['Node.js', 'SQLAlchemy', 'Redis', 'Oracle'],
  },
  {
    name: 'DEVOPS & INFRA',
    skills: [
      { name: 'Docker', level: 82 },
      { name: 'Linux / Nginx', level: 74 },
      { name: 'Traefik / Keycloak', level: 70 },
    ],
    extra: ['RabbitMQ', 'GitHub Actions', 'VirtualBox', 'Vercel', 'Render'],
  },
  {
    name: 'OUTILS & CONCEPTION',
    skills: [
      { name: 'Git / GitHub / GitLab', level: 86 },
      { name: 'UML / Merise', level: 80 },
      { name: 'Figma', level: 62 },
    ],
    extra: ['Postman', 'PuTTY', 'WinSCP', 'Xampp', 'Lucidchart'],
  },
];

export const STATS = [
  { value: '8+', label: 'PROJETS' },
  { value: '5 MOIS', label: 'STAGE DEVOPS' },
  { value: '2', label: 'CERTIFS' },
  { value: '39', label: 'TESTS UNITAIRES' },
];

export const LANGUAGES = [
  { lang: 'Français', level: 'Avancé' },
  { lang: 'Anglais', level: 'Intermédiaire' },
  { lang: 'Wolof', level: 'Maternelle' },
];

export const EXPERIENCE = {
  role: 'Stagiaire DevOps & Microservices',
  company: 'Engy-Partners',
  period: 'MAI → OCT. 2025 · 5 MOIS',
  tasks: [
    'Microservices FastAPI : développement et intégration',
    'Conteneurisation et orchestration avec Docker',
    'Traefik en reverse proxy, gestion du routage',
    'Keycloak pour l’authentification et les accès (IAM)',
    'RabbitMQ pour la communication asynchrone',
  ],
};

export const EDUCATION = [
  {
    degree: 'Cycle Ingénieur Génie Informatique (DIC1)',
    school: 'ESP · UCAD, Dakar',
    status: 'EN COURS',
  },
  { degree: 'DUT2 Informatique', school: 'ESP · UCAD, Dakar', status: 'OBTENU' },
  {
    degree: 'Bac Sciences Expérimentales S2',
    school: 'Lycée Billes · Mention Assez Bien',
    status: '2023',
  },
];

export const CERTIFICATIONS = [
  { name: 'Data Communication & Network Technology', issuer: 'Huawei Talent', date: '06/2024' },
  { name: 'UML & Object-Oriented Design Foundations', issuer: 'Udemy', date: '02/2025' },
];
