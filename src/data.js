export const personalInfo = {
  name: "RATSIRAVAINA Derandraibe",
  firstName: "Derandraibe",
  role: "Développeur Full Stack",
  location: "Madagascar",
  email: "derandraibetsiravaina@gmail.com",
  phone: "+261 34 05 985 07",
  github: "https://github.com/yderah123",
  linkedin: "",
  cv: "/cv/cv-derandraibe.pdf",
  availability: "Disponible pour missions freelance et collaborations",
  summary:
    "Développeur Full Stack basé à Madagascar, je crée des sites web, des boutiques e-commerce et des applications de gestion avec PHP, MySQL, JavaScript et React. J’aide les entreprises et les entrepreneurs à transformer leurs besoins en solutions numériques pratiques.",
  about: [
    "Je suis développeur Full Stack basé à Madagascar. Je conçois des sites web et des applications adaptés aux besoins des commerces, des petites entreprises et des organisations.",
    "Je travaille principalement avec PHP, MySQL, JavaScript, HTML, CSS et React. Mes projets portent notamment sur les boutiques en ligne, la gestion commerciale, les stocks, la gestion des paiements et les bases de données.",
    "De l’analyse du besoin à la réalisation, je cherche à proposer des solutions simples à utiliser, adaptées aux objectifs du client et faciles à faire évoluer."
  ]
};

export const services = [
  { icon: "⌘", title: "Sites web professionnels", description: "Création de sites vitrines modernes, adaptés aux téléphones et aux ordinateurs." },
  { icon: "▦", title: "Boutiques e-commerce", description: "Catalogue de produits, catégories, recherche, fiches produits et prise de commandes." },
  { icon: "▤", title: "Applications de gestion", description: "Outils web pour suivre les ventes, les stocks, les clients, les paiements, les achats et les dépenses." },
  { icon: "◫", title: "Bases de données", description: "Conception de bases de données relationnelles, structuration et requêtes SQL." },
  { icon: "◎", title: "Maintenance web", description: "Correction de problèmes, amélioration de fonctionnalités et assistance technique." },
  { icon: "▣", title: "Tableaux de bord", description: "Organisation des données et création de tableaux de bord simples pour le suivi d’activité." }
];

export const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "Responsive design", "TypeScript (en apprentissage)"] },
  { group: "Backend", items: ["PHP", "Java", "Python", "Node.js (notions)", "API REST"] },
  { group: "Bases de données", items: ["MySQL", "MariaDB", "PostgreSQL", "SQLite", "SQL", "phpMyAdmin", "pgAdmin"] },
  { group: "Génie logiciel", items: ["Programmation orientée objet", "Java Swing", "Modélisation de bases de données", "Architecture applicative", "Logiciels de gestion"] },
  { group: "Data & BI", items: ["Excel avancé", "Power BI", "KNIME", "Python / Pandas", "RStudio", "STATA", "Gretl"] },
  { group: "Outils", items: ["Git", "GitHub", "VS Code", "XAMPP", "Linux"] }
];

export const phases = ["Conception", "Développement", "Tests", "Livré"];

// group : "realise" | "encours" | "planifie"   ·   phase : 0 (à venir) à 4 (livré)
export const projects = [
  {
    id: "shopmanager", name: "ShopManager", category: "Logiciel de gestion", type: "Projet personnel",
    group: "encours", status: "En développement", phase: 2,
    description: "Application de gestion commerciale pour petites boutiques : produits, stocks, ventes, achats, caisse et rapports.",
    problem: "Les petits commerces ont besoin de suivre simplement leurs produits, leurs stocks et leurs opérations quotidiennes.",
    solution: "Une application unique qui regroupe tableau de bord, produits, catégories, ventes, achats, stock, clients, fournisseurs, dépenses, caisse, rapports et utilisateurs.",
    features: ["Tableau de bord : produits actifs, ventes du jour, bénéfice estimé, alertes de stock", "Ventes des 7 derniers jours et top 5 des produits vendus", "Modules ventes, achats, stock, clients et fournisseurs", "Dépenses, caisse, rapports, utilisateurs et paramètres"],
    role: "Conception et développement individuel.",
    stack: ["PHP", "MySQL / SQLite", "JavaScript", "HTML", "CSS"],
    image: "/images/shopmanager.jpg", demo: "", code: "https://github.com/yderah123", featured: true
  },
  {
    id: "gestion-commerciale", name: "Gestion commerciale", category: "Application web", type: "Projet personnel",
    group: "encours", status: "En développement", phase: 2,
    description: "Application de suivi des ventes, des clients, des vendeurs et des paiements, avec tableau de bord et mode hors ligne.",
    problem: "Centraliser les ventes, les clients et les paiements dans un seul outil, même quand la connexion est instable.",
    solution: "Une application avec tableau de bord de ventes, vente directe, suivi des paiements et accès aux données locales en cas de coupure réseau.",
    features: ["Ventes du jour, panier moyen et chiffre d'affaires sur 7 jours", "Gestion des produits, catégories, clients et vendeurs", "Nouvelle vente directe et suivi des paiements", "Mode hors ligne : les données locales restent accessibles"],
    role: "Conception et développement individuel.",
    stack: ["PHP", "MySQL", "JavaScript"],
    image: "/images/gestion-commerciale.jpg", demo: "", code: "", featured: true
  },
  {
    id: "gestion-paiements", name: "Gestion des paiements", category: "Application web", type: "Projet personnel",
    group: "realise", status: "Réalisé", phase: 4,
    description: "Application de gestion des paiements pour établissements, associations et mutuelles : personnes, tarifs, paiements, statuts, impayés et rapports PDF.",
    problem: "Les organisations doivent suivre les paiements, identifier les personnes en retard et gérer les statuts (actif, retraité, décédé) sans multiplier les fichiers Excel.",
    solution: "Un tableau de bord central avec KPI, courbe d'évolution sur 12 mois, répartition par diplôme, détection automatique des impayés de plus de 3 mois, gestion des statuts et génération de rapports PDF imprimables.",
    features: [
      "Tableau de bord : personnes actives, total encaissé, paiements du mois, impayés",
      "Courbe d'évolution des paiements sur 12 mois et camembert par diplôme",
      "Détection automatique des impayés (+3 mois sans paiement)",
      "Gestion des statuts : actif, retraité, décédé",
      "Rapports PDF : paiements, retraités, décédés, impayés, actifs",
      "Sécurité : CSRF, sessions, mots de passe hachés"
    ],
    role: "Conception et développement individuel.",
    stack: ["PHP", "MySQL", "JavaScript", "Chart.js", "Bootstrap Icons", "CSS"],
    image: "/images/gestion-paiements.jpg", demo: "", code: "https://github.com/yderah123", featured: true
  },
  {
    id: "Boutiques en ligne", name: "Numeriques BOUTIQUE", category: "E-commerce", type: "Projet personnel",
    group: "encours", status: "En développement", phase: 2,
    description: "Boutique en ligne de vêtements, chaussures et accessoires, avec catalogue de produits et prise de commande par téléphone.",
    problem: "Une boutique de mode a besoin d'une vitrine en ligne simple pour présenter ses produits et recevoir des commandes.",
    solution: "Une vitrine e-commerce présentant les produits par catégories, avec recherche, filtres et prise de commande par téléphone.",
    features: ["Catalogue avec catégories, recherche et filtres", "Promotions et produits vedettes", "Contact et commandes par téléphone"],
    role: "Conception et développement individuel.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/images/Online.jpg", demo: "", code: "", featured: true
  },
  {
    id: "ventes-automobiles", name: "Gestion des ventes automobiles", category: "Application web", type: "Projet personnel",
    group: "realise", status: "Réalisé", phase: 4,
    description: "Application web de gestion des ventes automobiles, avec interface utilisateur et gestion des données.",
    problem: "Suivre les ventes de véhicules et les données associées de façon organisée.",
    solution: "Une application web dotée d'une interface de saisie et de consultation, reliée à une base de données relationnelle.",
    features: ["Interface de gestion des ventes", "Gestion et consultation des données", "Base de données relationnelle MySQL"],
    role: "Conception et développement de l'application.",
    stack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "", demo: "", code: "", featured: false
  },
  {
    id: "pieces-automobiles", name: "Gestion des ventes de pièces automobiles", category: "Logiciel de gestion", type: "Projet collectif",
    group: "realise", status: "Réalisé", phase: 4,
    description: "Logiciel de bureau de gestion des ventes de pièces automobiles, avec gestion des produits, des ventes, du stock et des clients, développé en équipe.",
    problem: "Gérer les ventes de pièces automobiles, suivre les produits, les stocks et le traitement des données dans un logiciel de bureau.",
    solution: "Un logiciel Java avec interface Swing et base MySQL, développé en groupe, permettant d'enregistrer les ventes, gérer les pièces, consulter l'historique et suivre les données.",
    features: [
      "Gestion des pièces automobiles : ajout, modification, suppression",
      "Enregistrement des ventes et calcul automatique des montants",
      "Suivi du stock et des produits disponibles",
      "Gestion des clients et consultation de l'historique des ventes",
      "Traitement des données et base MySQL relationnelle",
      "Interface Java Swing"
    ],
    role: "Participation à la conception, au développement des fonctionnalités de gestion, de vente et de traitement des données, ainsi qu'à la modélisation de la base de données.",
    stack: ["Java", "Java Swing", "MySQL"],
    image: "/images/pieces-automobiles.jpg", demo: "", code: "", featured: true
  },
  {
    id: "meal-system", name: "MEAL Management System", category: "Système d'information", type: "Projet personnel",
    group: "planifie", status: "Planifié", phase: 0,
    description: "Système d'information de suivi des activités, indicateurs, résultats et rapports de projets.",
    problem: "Les équipes de projet doivent centraliser leurs données de suivi et produire des rapports cohérents.",
    solution: "Un outil de gestion des indicateurs, de collecte, de suivi des activités, d'analyse et de reporting.",
    features: [],
    role: "Projet individuel à concevoir et développer.",
    stack: ["PHP", "MySQL", "KoboToolbox", "Power BI"],
    image: "", demo: "", code: "", featured: false
  }
];

export const process = [
  { title: "Analyse du besoin", text: "Comprendre le contexte, les utilisateurs et les contraintes." },
  { title: "Conception", text: "Modéliser les données et structurer l'application." },
  { title: "Développement", text: "Programmation orientée objet, SQL, interfaces et API." },
  { title: "Tests & qualité", text: "Vérifier les fonctionnalités et corriger les anomalies." },
  { title: "Versionnage & doc", text: "Git/GitHub et documentation du produit." }
];

export const experiences = [
  { period: "Septembre 2026", title: "Agent collecteur de données", organization: "ONG VONJY VI", location: "Trois districts, région Atsimo-Andrefana", description: "Collecte de données quantitatives et qualitatives auprès des ménages, saisie via KoboToolbox, entretiens dans le respect des protocoles et de la confidentialité.", kind: "Terrain" },
  { period: "Mai 2026", title: "Enquêteur, évaluation des élèves", organization: "ONG UWS Madagascar", location: "Andavadoaky", description: "Collecte de données sur tablette (KoboCollect) et supports papier. Formation GESSI : égalité de genre, protection et inclusion sociale.", kind: "Terrain" },
  { period: "Janvier 2026", title: "Stagiaire chargé de projet", organization: "FID ZARA-MIRA", location: "Direction régionale de Toliara", description: "Suivi et saisie de dossiers de bénéficiaires, gestion documentaire, traitement et analyse d'informations sous Excel.", kind: "Stage" }
];

export const education = [
  { period: "2026", title: "Master 2 en Économie", organization: "Analyse et Économie Appliquée · Université de Toliara", description: "Analyse économique, méthodes quantitatives et exploitation des données." },
  { period: "Parcours universitaire", title: "Licence 3 Informatique", organization: "Sciences et Ingénierie", description: "Développement logiciel, programmation, bases de données et systèmes d'information." }
];

export const learning = [
  { title: "Data science : analyse de données avec Power BI et KNIME", organization: "ONG IDEA Academy", date: "Mai 2025", note: "Formation professionnelle" },
  { title: "Analyse qualitative et quantitative", organization: "Observatoire rural du Makay, Université de Toliara", date: "16–19 novembre", note: "Atelier pratique" }
];

export const projectFilters = [
  { id: "tous", label: "Tous" }, { id: "realise", label: "Réalisés" },
  { id: "encours", label: "En cours" }, { id: "planifie", label: "Planifiés" }
];