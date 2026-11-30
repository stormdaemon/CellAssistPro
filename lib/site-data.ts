export const SITE = {
  name: "CelAssistPro",
  tagline: "Votre bras droit stratégique",
  founder: "Céline Bardan",
  /** Forme juridique : entrepreneur individuel (mention « EI » obligatoire). */
  legalName: "Céline Bardan EI",
  siren: "999 130 982",
  /** Date d'immatriculation au répertoire SIRENE. */
  foundingDate: "2026-01-01",
  legalAddress: "3 Les Vignes de Chez Rullier, 16250 Champagne-Vigny",
  address: {
    street: "3 Les Vignes de Chez Rullier",
    postalCode: "16250",
    town: "Champagne-Vigny",
    department: "Charente",
    region: "Nouvelle-Aquitaine",
  },
  baseUrl: "https://celassistpro.fr",
  email: "celassistpro@gmail.com",
  /** Ligne directe de Céline, affichée telle quelle (espaces insécables) et composée au format international. */
  phone: "07 67 27 63 36",
  phoneHref: "tel:+33767276336",
  calendlyUrl: "https://calendly.com/celassistpro/15min",
  /** Conteneur Google Tag Manager (campagnes Google Ads, réglées par Alexis Chesne). */
  gtm: "GTM-5M3C874Q",
  googleBusinessUrl:
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL ??
    "https://maps.app.goo.gl/31UW2GBGLZLqhagu6",
  /** URL stable de la fiche Google (identifiant CID), pour les données structurées. */
  googleMapsCidUrl: "https://www.google.com/maps?cid=14434061801042988841",
  socials: {
    /** Profil personnel de Céline Bardan. */
    linkedin: "https://www.linkedin.com/in/c%C3%A9line-bardan-39897515b/",
    /** Page entreprise CelAssistPro. */
    linkedinCompany: "https://www.linkedin.com/company/celassistpro",
    facebook: "https://www.facebook.com/people/CelassistPro/61585664695001/",
    instagram: "https://www.instagram.com/celassistpro_/",
  },
};

/**
 * Description canonique de l'entreprise, à reprendre telle quelle partout
 * (site, llms.txt, données structurées, profils tiers).
 */
export const CANONICAL_DESCRIPTION =
  "CelAssistPro est l'activité d'assistance administrative indépendante de Céline Bardan, basée à Champagne-Vigny (Charente) : délégation, structuration et automatisation de la gestion des TPE, artisans et indépendants, sur place en Charente et à distance partout en France.";

/**
 * Libellés de CTA uniques sur tout le site : deux parcours, deux formulations.
 * Toute autre variante (« diagnostic gratuit », « mon diagnostic »…) est proscrite,
 * pour que le visiteur identifie immédiatement où mène chaque bouton.
 */
export const CTA = {
  /** Rendez-vous Calendly de 15 minutes. */
  primary: "Réserver mon diagnostic stratégique — 15\u00a0min",
  /** Version courte du CTA principal, pour la barre de navigation. */
  primaryShort: "Diagnostic — 15\u00a0min",
  /** Auto-diagnostic en ligne (/diagnostic). */
  secondary: "Évaluer mon temps perdu — 5\u00a0min",
} as const;

/** Le site est classé comme un vrai dossier : chaque rubrique a sa couleur de chemise. */
export type Chemise = "lilas" | "or" | "saumon" | "sauge" | "ciel" | "kraft" | "rose" | "gris";

export type NavItem = {
  href: string;
  label: string;
  chemise: Chemise;
  children?: { href: string; label: string; chemise: Chemise }[];
};

export const NAVIGATION: NavItem[] = [
  { href: "/", label: "Accueil", chemise: "lilas" },
  {
    href: "/assistante-administrative",
    label: "Services",
    chemise: "or",
    children: [
      { href: "/assistante-administrative", label: "Assistance administrative", chemise: "or" },
      { href: "/secretaire-independante", label: "Secrétariat externalisé", chemise: "ciel" },
      { href: "/bras-droit-automatisation", label: "Bras droit & automatisation", chemise: "lilas" },
      { href: "/facturation-electronique", label: "Facturation électronique", chemise: "saumon" },
      { href: "/assistante-administrative-charente", label: "En Charente", chemise: "sauge" },
      { href: "/mes-offres", label: "Mes offres", chemise: "or" },
    ],
  },
  { href: "/assistante-administrative-btp", label: "Expertise BTP", chemise: "kraft" },
  { href: "/cas-concrets", label: "Cas concrets", chemise: "saumon" },
  { href: "/a-propos", label: "À propos", chemise: "sauge" },
  { href: "/blog", label: "Blog", chemise: "ciel" },
  { href: "/contact", label: "Contact", chemise: "rose" },
];

const CHEMISES_DES_AUTRES_PAGES: Record<string, Chemise> = {
  "/diagnostic": "or",
  "/mentions-legales": "gris",
  "/politique-confidentialite": "gris",
};

/** Couleur de la chemise d'une page : sert à la page, à son onglet et à la transition. */
export function chemiseDe(chemin: string): Chemise {
  const page = chemin.split(/[?#]/)[0];

  if (page.startsWith("/blog")) {
    return "ciel";
  }

  for (const item of NAVIGATION) {
    const trouve = [item, ...(item.children ?? [])].reverse().find((lien) => lien.href === page);
    if (trouve) {
      return trouve.chemise;
    }
  }

  return CHEMISES_DES_AUTRES_PAGES[page] ?? "gris";
}

/** Intitulé de l'onglet affiché pendant la transition vers une page. */
export function intituleDe(chemin: string): string {
  const page = chemin.split(/[?#]/)[0];

  if (page.startsWith("/blog")) {
    return "Blog";
  }
  if (page === "/diagnostic") {
    return "Diagnostic";
  }

  for (const item of NAVIGATION) {
    const trouve = [item, ...(item.children ?? [])].reverse().find((lien) => lien.href === page);
    if (trouve) {
      return trouve.label;
    }
  }

  return "CelAssistPro";
}

/** Navigation aplatie (sous-menus dépliés), pour le pied de page. */
export const FOOTER_NAVIGATION = NAVIGATION.flatMap((item) =>
  item.children ? item.children : [item],
);

/**
 * Métadonnées des pages fixes. `title` : 60 caractères au plus (au-delà, Google tronque) ;
 * `description` : 120 à 155 caractères ; `lastModified` : date de la dernière évolution réelle
 * du contenu, reprise par le sitemap.
 */
export const SEO = {
  home: {
    path: "/",
    title: "Assistante administrative indépendante en Charente",
    description:
      "Devis, factures, relances, pré-comptabilité : Céline Bardan prend en charge votre administratif, sur place autour d'Angoulême ou à distance.",
    lastModified: "2026-10-28",
  },
  assistance: {
    path: "/assistante-administrative",
    title: "Assistante administrative à distance pour TPE | CelAssistPro",
    description:
      "Devis, facturation, relances, pièces comptables, boîte mail : déléguez tout ou partie de votre gestion, à la mission ou au mois, partout en France.",
    lastModified: "2026-10-28",
  },
  secretaire: {
    path: "/secretaire-independante",
    title: "Secrétaire indépendante : secrétariat externalisé pour TPE",
    description:
      "Secrétariat externalisé pour TPE, artisans et indépendants : boîte mail, devis, factures, relances, classement, suivi. En Charente ou à distance.",
    lastModified: "2026-10-28",
  },
  btp: {
    path: "/assistante-administrative-btp",
    title: "Assistante administrative BTP indépendante | CelAssistPro",
    description:
      "Devis, acomptes, situations, relances, pièces pour le comptable : l'administratif de vos chantiers tenu par une assistante du bâtiment depuis 2017.",
    lastModified: "2026-10-28",
  },
  premium: {
    path: "/bras-droit-automatisation",
    title: "Bras droit administratif et automatisation pour TPE",
    description:
      "Circuits clairs, outils adaptés, relances et classements automatisés, assistants IA : votre TPE dépend moins de vous. Sans engagement, devis sous 48 h.",
    lastModified: "2026-10-28",
  },
  invoicing: {
    path: "/facturation-electronique",
    title: "Facturation électronique 2026-2027 : guide TPE et artisans",
    description:
      "Réception obligatoire depuis septembre 2026, émission en 2027 pour les TPE : calendrier, plateforme agréée, sanctions et accompagnement pour être en règle.",
    lastModified: "2026-10-28",
  },
  charente: {
    path: "/assistante-administrative-charente",
    title: "Assistante administrative à Angoulême et en Charente",
    description:
      "Assistante administrative indépendante basée à Champagne-Vigny : déplacements à Angoulême, Cognac, Barbezieux, Jarnac et dans toute la Charente.",
    lastModified: "2026-10-28",
  },
  offers: {
    path: "/mes-offres",
    title: "Formules d'accompagnement administratif | CelAssistPro",
    description:
      "Structuration, restructuration ou pilotage automatisé : mission ponctuelle ou suivi mensuel pour TPE et PME, sans engagement, devis personnalisé sous 48 h.",
    lastModified: "2026-10-28",
  },
  about: {
    path: "/a-propos",
    title: "Céline Bardan, assistante administrative en Charente",
    description:
      "BTS Assistant de gestion PME-PMI, 30 ans d'administratif et de pré-comptabilité, formée à l'IA : le parcours et la méthode de Céline Bardan.",
    lastModified: "2026-10-28",
  },
  cases: {
    path: "/cas-concrets",
    title: "Cas clients et témoignages : TPE et artisans | CelAssistPro",
    description:
      "Devis envoyés sous 24 h dans le bâtiment, présentations préparées en 30 min au lieu de 2 h 30, facturation électronique maîtrisée en 1 h : les détails.",
    lastModified: "2026-10-28",
  },
  resources: {
    path: "/diagnostic",
    title: "Test : combien d'heures perdez-vous en administratif ?",
    description:
      "10 questions, 5 minutes, résultat immédiat, aucune donnée collectée : estimez votre temps perdu en administratif et recevez 3 actions concrètes.",
    lastModified: "2026-10-28",
  },
  blog: {
    path: "/blog",
    title: "Blog : gestion administrative des TPE et artisans",
    description:
      "Facturation électronique, relances, pré-comptabilité, délégation, automatisation : des méthodes concrètes, testées en entreprise, pour gagner du temps.",
    lastModified: "2026-10-28",
  },
  contact: {
    path: "/contact",
    title: "Contact | CelAssistPro, Céline Bardan",
    description:
      "Réservez un diagnostic gratuit de 15 minutes ou écrivez-moi : mission ponctuelle ou suivi régulier, en Charente ou à distance. Réponse sous 24 h ouvrées.",
    lastModified: "2026-10-28",
  },
  legal: {
    path: "/mentions-legales",
    title: "Mentions légales | CelAssistPro",
    description:
      "Mentions légales de CelAssistPro (Céline Bardan, entrepreneur individuel) : éditrice, SIREN, adresse, directrice de la publication, hébergeur.",
    lastModified: "2026-10-28",
  },
  privacy: {
    path: "/politique-confidentialite",
    title: "Politique de confidentialité | CelAssistPro",
    description:
      "Quelles données CelAssistPro collecte (formulaire, prise de rendez-vous), pourquoi, combien de temps elles sont conservées et comment exercer vos droits.",
    lastModified: "2026-11-08",
  },
} as const;

export type SeoKey = keyof typeof SEO;

/** Preuves affichées directement sous le titre de la page d'accueil. */
export const heroProofs = [
  { text: "30 ans d'expertise administrative" },
  { text: "Depuis 2017 au cœur d'une entreprise du bâtiment" },
  { text: "IA & automatisation" },
  { text: "Charente · à distance partout en France" },
];

/**
 * Les trois portes d'entrée de la page d'accueil : un visiteur venu chercher
 * une assistante doit pouvoir rester sur ce besoin, ou monter en gamme.
 */
export const entryPoints = [
  {
    title: "Déléguer mon administratif",
    text: "Devis, facturation, relances, pré-comptabilité, classement, suivi des règlements et gestion courante.",
    linkLabel: "Découvrir l'assistance administrative",
    href: "/assistante-administrative",
  },
  {
    title: "Je suis artisan ou dirigeant dans le BTP",
    text: "Une gestion adaptée aux réalités du terrain : devis, acomptes, relances, chantiers, facturation, justificatifs et pré-comptabilité.",
    linkLabel: "Découvrir l'expertise BTP",
    href: "/assistante-administrative-btp",
  },
  {
    title: "Structurer et automatiser mon entreprise",
    text: "Organisation, processus, outils, IA, automatisations et pilotage pour réduire la dépendance au dirigeant.",
    linkLabel: "Découvrir l'accompagnement stratégique",
    href: "/bras-droit-automatisation",
  },
];

/** Résultats chiffrés remontés sur la page d'accueil (détaillés dans /cas-concrets). */
export const homeResults = [
  { value: "24 h", label: "Devis envoyés après structuration du circuit" },
  { value: "2 h 30 → 30 min", label: "Temps de préparation d'une présentation client" },
  { value: "1 h", label: "Pour devenir autonome sur un nouvel outil de facturation" },
];

/** Bloc avant / après de la page d'accueil. */
export const beforeAfter = [
  { before: "Informations dispersées", after: "Un circuit défini" },
  { before: "Relances à retenir", after: "Relances suivies ou automatisées" },
  { before: "Devis en attente", after: "Devis suivis jusqu'à la signature" },
  {
    before: "Justificatifs recherchés en urgence",
    after: "Documents organisés au fil de l'eau",
  },
  {
    before: "Tout repose sur le dirigeant",
    after: "La gestion continue sans dépendre de sa mémoire",
  },
  { before: "Administratif subi", after: "Gestion pilotée" },
];

/** Ce qui peut être délégué — page /assistante-administrative. */
export const delegableTasks = [
  "Devis et facturation",
  "Suivi des règlements",
  "Relances clients",
  "Préparation et transmission des pièces comptables",
  "Classement et organisation documentaire",
  "Suivi administratif",
  "Gestion de boîte mail",
  "Tableaux de suivi",
  "Aide à la mise en place d'outils",
  "Missions ponctuelles ou récurrentes",
];

/** Corps de métier que Céline connaît déjà. */
export const btpTrades = [
  "Charpente",
  "Couverture",
  "Ossature bois",
  "Menuiserie",
  "Placo",
  "Isolation",
  "Démoussage",
  "Plomberie",
  "Climatisation",
  "Électricité",
  "Travaux d'intérieur",
  "Paysagiste",
];

/** Le circuit administratif complet d'une entreprise du bâtiment. */
export const btpWorkflow = [
  "Demande client",
  "Qualification",
  "Rendez-vous",
  "Prise de cotes",
  "Devis",
  "Relance",
  "Acompte",
  "Chantier",
  "Facture",
  "Encaissement",
  "Comptabilité",
  "Avis client",
];

/** Les trois piliers de la page /bras-droit-automatisation. */
export const premiumPillars = [
  {
    title: "Structurer",
    text: "Mettre de l'ordre dans les circuits et définir qui fait quoi, quand et avec quel outil.",
  },
  {
    title: "Automatiser",
    text: "Supprimer les manipulations inutiles : relances, classements, formulaires, documents, assistants IA et transmissions.",
  },
  {
    title: "Piloter",
    text: "Suivre les échéances, contrôler le fonctionnement du système et l'ajuster quand l'entreprise évolue.",
  },
];

export type PainPoint = {
  text: string;
};

export const painPoints: PainPoint[] = [
  {
    text: "Vos devis et factures partent en retard — et vos relances aussi.",
  },
  {
    text: "Votre dimanche soir est consacré à l'administratif au lieu de votre famille.",
  },
  {
    text: "Votre expert-comptable vous relance pour des pièces manquantes.",
  },
  {
    text: "Vous savez que vous perdez du temps et de l'argent, mais vous n'avez personne à qui déléguer.",
  },
];

export const methodSteps = [
  {
    title: "Le diagnostic",
    paragraphs: [
      "En 15 minutes, nous identifions ensemble les 3 points de friction qui vous coûtent le plus de temps. C'est gratuit et sans engagement.",
    ],
  },
  {
    title: "Le système",
    paragraphs: [
      "D'abord les fondations, ensuite la vitesse.",
      "Votre entreprise se crée ? Je structure votre gestion dès le départ — circuits de devis, facturation, classement, suivi — pour qu'elle naisse organisée.",
      "Votre entreprise a plus de 2 ans ? Je restructure l'existant : on garde ce qui fonctionne, on répare ce qui fuit, on simplifie ce qui s'est empilé.",
      "Et seulement ensuite, j'automatise : assistants IA personnalisés, relances et circuits qui tournent seuls. Automatiser le désordre ne fait qu'accélérer le désordre — c'est pour ça que l'ordre vient d'abord.",
    ],
  },
  {
    title: "Le pilotage",
    paragraphs: [
      "Je veille, j'ajuste, je vous rends compte. Vous gardez la vision, je tiens la barre administrative. Votre structure est pilotée avec rigueur — vous le savez, vous dormez tranquille.",
    ],
  },
];

export const offers = [
  {
    name: "La Structuration",
    shortName: "Structuration",
    short: "Votre entreprise se crée ? Elle naît organisée.",
    audience: "Vous créez votre entreprise, ou elle a moins de 2 ans. Tout est à poser : la facturation, le classement, le suivi des règlements, les échéances. C'est maintenant que tout se joue.",
    what: "Je pose les fondations de votre gestion dès le départ : circuits de devis et de facturation, organisation documentaire, suivi de trésorerie, calendrier des échéances. Votre entreprise naît organisée — vous ne connaîtrez jamais le bureau qui déborde.",
    result: "Une gestion saine dès le premier jour, et les bons réflexes pour qu'elle le reste.",
  },
  {
    name: "La Restructuration",
    shortName: "Restructuration",
    short: "Votre gestion s'est empilée ? On remet tout au cordeau.",
    badge: "Le point de départ le plus fréquent",
    audience: "Votre entreprise tourne depuis plusieurs années, mais la gestion s'est empilée : documents éparpillés, relances oubliées, échéances subies, dimanche soir sacrifié. Rien de grave — mais rien d'organisé non plus.",
    what: "Je remets de l'ordre dans l'existant : on garde ce qui fonctionne, on répare ce qui fuit, on simplifie ce qui s'est accumulé. Selon l'état des lieux, l'intervention est légère ou approfondie — le diagnostic gratuit le dit honnêtement.",
    result: "Une gestion remise au cordeau, des heures retrouvées chaque semaine, et la visibilité sur votre trésorerie.",
  },
  {
    name: "Le Pilotage automatisé",
    shortName: "Pilotage automatisé",
    short: "Votre système est posé ? On le fait tourner tout seul.",
    audience: "Votre gestion est structurée — par moi ou par vous — et vous voulez maintenant qu'elle tourne toute seule : que les tâches répétitives disparaissent de votre semaine.",
    what: "J'automatise l'ensemble de votre gestion, brique par brique : tri et réponses de boîte mail, relances de factures, devis récurrents, pré-comptabilité, prise de rendez-vous, tableaux de suivi, assistants IA personnalisés à votre activité. Chaque automatisation est testée et documentée.",
    result: "Des heures récupérées chaque semaine, et une gestion qui tourne pendant que vous êtes sur votre cœur de métier.",
    promise:
      "Et voici ma promesse à contre-courant : chaque automatisation installée réduit le coût de votre pilotage mensuel. Plus votre système travaille, moins vous payez. Mon objectif : que les heures de tâches répétitives disparaissent de votre semaine.",
  },
];

export const offerFaqs = [
  {
    question: "Pourquoi pas de tarifs affichés ?",
    answer:
      "Parce que deux entreprises n'ont jamais le même volume ni les mêmes outils. Le diagnostic gratuit me permet de chiffrer juste — ni trop, ni trop peu. Vous recevez un devis clair sous 48 h, sans surprise ensuite. Pour vous faire une idée des prix pratiqués, j'ai rassemblé les [repères tarifaires publiés sur le marché](/blog/tarif-assistante-administrative-independante-facteurs).",
  },
  {
    question: "Comment travaillez-vous : sur place ou à distance ?",
    answer:
      "Les deux. En Charente, je me déplace chez vous quand c'est utile — pour le diagnostic, la mise en place, ou un point régulier autour de vos vrais dossiers. Le reste du temps, et partout ailleurs en France, tout passe par des outils simples et sécurisés que je mets en place pour vous : si vous savez envoyer un email, vous savez travailler avec moi.",
  },
  {
    question: "Et la confidentialité de mes données ?",
    answer:
      "Clause de confidentialité systématique dans chaque contrat, outils conformes RGPD, et 30 ans d'habitude de manipuler des données sensibles avec discrétion.",
  },
  {
    question: "Suis-je engagé sur la durée ?",
    answer:
      "Non. Les accompagnements mensuels sont sans engagement au-delà du préavis prévu au contrat. Mon pari : c'est le résultat qui vous fera rester.",
  },
  {
    question: "Puis-je faire appel à vous pour une toute petite mission ?",
    answer:
      "Oui, et c'est même tout l'intérêt du freelance : une heure de formation, une demi-journée de remise en ordre, une mission ponctuelle ou récurrente — vous payez exactement le besoin, rien de plus. Pas de recrutement, pas de charges, pas d'engagement minimum.",
  },
  {
    question: "Remplacez-vous mon expert-comptable ?",
    answer:
      "Non, je le complète. Je prépare, classe et transmets tout ce dont il a besoin — il gagne du temps, vous gagnez en sérénité, et souvent en honoraires.",
  },
];

export const caseStudies = [
  {
    metric: "24 h",
    title: "Du carnet de commandes plein… au pilotage serein",
    context:
      "Chez un client de CelAssistPro, une entreprise du bâtiment en pleine activité : des chantiers qui s'enchaînent, mais des devis rédigés le soir, des relances oubliées, des échéances découvertes au dernier moment. Le dirigeant excellait sur ses chantiers, mais son administratif passait après.",
    work:
      "Structuration complète du quotidien administratif : circuit devis → envoi → relance → facture, suivi des règlements, anticipation des échéances, coordination avec le cabinet comptable. Puis automatisation des relances et du classement des pièces.",
    result:
      "Devis envoyés sous 24 h, plus aucune relance oubliée, échéances anticipées au lieu d'être subies.",
  },
  {
    metric: "÷5",
    title: "De 2 h 30 à 30 minutes par présentation client",
    context:
      "Chez un client de CelAssistPro, chaque rendez-vous exigeait une présentation personnalisée : environ 2 h 30 de préparation et de mise en forme, à chaque fois. Un temps invisible qui rognait les soirées et limitait le nombre de rendez-vous possibles.",
    work:
      "Un assistant IA sur mesure qui génère ses présentations à partir de ses notes de rendez-vous, directement dans sa charte graphique, avec une documentation simple pour qu'il puisse le faire seul.",
    result:
      "30 minutes par présentation au lieu de 2 h 30, une qualité constante, et la possibilité d'accepter davantage de rendez-vous sans travailler plus tard.",
  },
  {
    metric: "1 h",
    title: "Conforme à la facturation électronique — et autonome — en une heure",
    context:
      "Chez un client de CelAssistPro, la réforme de la facturation électronique approchait : quel outil choisir, quelles mentions obligatoires, comment faire concrètement ? Le risque : la non-conformité, ou des heures perdues à chercher sans méthode.",
    work:
      "Choix et paramétrage de l'outil de facturation adapté à son activité, guide pas-à-pas personnalisé, puis une séance de formation d'une heure : première vraie facture émise en direct, réception fournisseur configurée, checklist de contrôle remise.",
    result:
      "Conforme, équipé et autonome au terme d'une heure de formation.",
  },
];

export const testimonials = [
  {
    name: "Raphaël",
    role: "dirigeant de BR16BATIMENT",
    quote:
      "Céline gère ma structure depuis 2017 — d'abord dans l'ombre, en plus de son travail, puis officiellement depuis janvier 2026. Je l'ai vue tenir l'administratif, les échéances et le suivi d'une entreprise du bâtiment au quotidien, pendant des années. Devis suivis, relances faites, échéances anticipées au lieu d'être subies. Sans elle, je passerais mes soirées au bureau au lieu d'être sur mes chantiers. Si elle fait pour vous le dixième de ce qu'elle fait ici, vous ne reviendrez pas en arrière.",
  },
  {
    name: "Tanya",
    role: "courtière en prêts (Limoges)",
    quote:
      "J'ai rencontré Céline en janvier 2026, et elle a commencé par une chose toute simple : automatiser ma boîte mail. Chaque demande reçoit maintenant un accusé de réception qui annonce une réponse sous 48 h. Ça paraît anodin — c'est environ une heure de gagnée par semaine, mais surtout : plus de clients qui relancent au bout de deux jours, plus cette pression de devoir répondre dans la minute. Mes clients se sentent pris en charge immédiatement, et moi je réponds quand c'est le bon moment. C'est exactement ça, son talent : des solutions simples qui changent le quotidien.",
  },
  {
    name: "Olivier Lachèvre",
    role: "architecte infrastructure informatique",
    quote:
      "Céline est la personne qu'il vous faut : consciencieuse dans ce qu'elle fait, et quelqu'un qui n'a pas peur de s'investir dans l'inconnu.",
  },
  {
    name: "Magali",
    role: "consultante & coach en évolution professionnelle",
    quote:
      "Libérez-vous l'esprit, concentrez-vous sur votre cœur de métier. N'hésitez pas à déléguer vos tâches administratives à Céline. Le travail sera bien fait et toujours avec le sourire. Libérez-vous de l'espace pour votre cœur de métier.",
  },
];

export const quizQuestions = [
  "Vos devis partent-ils plus de 48 h après la demande du client ?",
  "Des factures impayées attendent-elles une relance que vous n'avez pas encore faite ?",
  "Travaillez-vous sur votre administratif le soir ou le week-end ?",
  "Votre expert-comptable vous relance-t-il pour des pièces manquantes ?",
  "Découvrez-vous des échéances (URSSAF, TVA, assurances…) au dernier moment ?",
  "Ressaisissez-vous les mêmes informations dans plusieurs outils (devis, factures, tableaux…) ?",
  "Perdez-vous du temps à retrouver un document, un email ou un dossier ?",
  "Reportez-vous des tâches administratives plusieurs jours de suite ?",
  "Avez-vous du mal à savoir où en est votre trésorerie sans faire de calculs ?",
  "Pensez-vous à votre paperasse pendant vos moments en famille ?",
];

export const quizAnswerOptions = [
  { label: "Jamais", points: 0 },
  { label: "Parfois", points: 1 },
  { label: "Souvent", points: 2 },
  { label: "En permanence", points: 3 },
];

export const quizProfiles = [
  {
    min: 0,
    max: 8,
    score: "0 à 8 points",
    title: "Vous tenez la barre",
    estimate: "2 à 4 h perdues par semaine",
    text: "Votre gestion est globalement maîtrisée. Estimation : 2 à 4 h perdues par semaine.",
    actions: [
      "Automatiser vos relances",
      "Centraliser vos documents",
      "Bloquer un créneau administratif fixe hebdomadaire",
    ],
  },
  {
    min: 9,
    max: 18,
    score: "9 à 18 points",
    title: "Ça déborde par moments",
    estimate: "5 à 9 h perdues par semaine",
    text: "Votre administratif vous coûte environ 5 à 9 h par semaine — plus d'une journée par mois.",
    actions: [
      "Mettre en place un circuit devis-facture-relance",
      "Préparer vos pièces comptables au fil de l'eau",
      "Automatiser ce qui se répète",
    ],
  },
  {
    min: 19,
    max: 30,
    score: "19 à 30 points",
    title: "Surcharge structurelle",
    estimate: "10 h ou plus perdues par semaine",
    text: "Vous perdez probablement 10 h ou plus par semaine — l'équivalent d'une journée et demie. Ce n'est pas un manque de volonté : c'est un problème de système. Bonne nouvelle : c'est exactement ce qui se répare le mieux. Parlons-en 15 minutes.",
    actions: [
      "Identifier les 3 circuits qui fuient le plus (devis, relances, pièces comptables)",
      "Remettre de l'ordre avant d'ajouter le moindre outil",
      "Réserver 15 minutes pour poser votre situation — c'est gratuit",
    ],
  },
];

export const values = [
  {
    title: "Rigueur",
    text: "Votre gestion est tenue au cordeau, sans approximation.",
  },
  {
    title: "Discrétion",
    text: "Vos données et vos chiffres restent entre nous, contractuellement.",
  },
  {
    title: "Clarté",
    text: "Vous savez toujours où vous en êtes, sans jargon.",
  },
];
