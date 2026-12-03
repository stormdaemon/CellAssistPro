import type { BlogArticle } from "../types";

export const article: BlogArticle = {
  "slug": "ia-donnees-clients-rgpd-tpe",
  "title": "ChatGPT et données clients : ce qu'une TPE peut y mettre, ce qu'elle doit garder",
  "seoTitle": "ChatGPT et RGPD : ce qu'une TPE peut y mettre ou non",
  "description": "Données clients, secret professionnel, réglages d'entraînement et AI Act : ce qu'une TPE peut saisir dans ChatGPT, avec 7 règles et un exemple d'anonymisation.",
  "category": "Automatisation & IA",
  "keyword": "ChatGPT RGPD",
  "datePublished": "2026-12-03",
  "dateModified": "2026-12-03",
  "image": {
    "src": "/images/blog/ia-donnees-clients-rgpd-tpe.jpg",
    "alt": "Dossier clients fermé par un petit cadenas posé à côté d'un ordinateur portable affichant une conversation",
    "credit": "Illustration générée par IA (Gemini)"
  },
  "intro": [
    "Dans la version gratuite ou personnelle de ChatGPT, ou d'une autre intelligence artificielle (IA) grand public, une très petite entreprise (TPE) ne doit pas saisir de données clients identifiables, ni d'informations couvertes par le secret professionnel. Pour des données clients, il faut une offre professionnelle qui n'entraîne pas ses modèles sur vos contenus, un contrat de sous-traitance, et l'habitude de pseudonymiser les textes avant de les coller. Ces règles reprennent les recommandations de la Commission nationale de l'informatique et des libertés (CNIL) et de l'Agence nationale de la sécurité des systèmes d'information (ANSSI), vérifiées au 3 décembre 2026.",
    "Ces décisions tiennent en quelques points qu'on règle une fois, puis qu'on applique à chaque saisie. Si vous préférez confier ce suivi à quelqu'un qui le connaît, un [accompagnement en automatisation et IA](/bras-droit-automatisation) reste une option parmi d'autres."
  ],
  "sections": [
    {
      "heading": "Peut-on mettre des données clients dans ChatGPT ?",
      "paragraphs": [
        "Pas dans une version gratuite ou personnelle, c'est la réponse la plus prudente au 3 décembre 2026. Un nom, une adresse, un numéro de téléphone, un montant de facture rattaché à une personne ou une information de santé ne doivent pas être collés dans ces outils. Restent possibles un texte anonymisé ou pseudonymisé, ou une offre professionnelle encadrée par un contrat."
      ]
    },
    {
      "heading": "Ce que devient ce que vous tapez dans une IA en ligne",
      "paragraphs": [
        "Un texte saisi dans une IA en ligne arrive chez le fournisseur. Selon l'offre et les réglages, il peut être conservé, relu ou réutilisé pour améliorer les modèles."
      ],
      "list": [
        "Entraînement : sur les comptes personnels, l'usage des conversations pour entraîner le modèle est souvent activé par défaut.",
        "Relecture : une partie des discussions avec Gemini, l'IA de Google, est relue par des humains, dissociée du compte et conservée jusqu'à trois ans.",
        "Pouce : chez ChatGPT, un pouce haut ou bas peut entraîner l'utilisation de toute la conversation.",
        "Accès : l'ANSSI recommande de considérer que toute donnée transmise à un modèle hébergé peut être accessible à son fournisseur."
      ]
    },
    {
      "heading": "Ce que recommandent la CNIL et l'ANSSI",
      "paragraphs": [
        "La CNIL demande de ne pas fournir de données personnelles à un système d'IA générative, et de ne lui confier aucune décision sur des personnes. Elle recommande aussi de former les utilisateurs et de ne pas cacher les limites de l'outil.",
        "L'ANSSI va plus loin pour les données sensibles : elle demande de proscrire les outils d'IA générative sur Internet pour un usage professionnel qui implique des données personnelles, contractuelles, juridiques ou financières, ainsi que des mots de passe et des clés d'API."
      ]
    },
    {
      "heading": "Ce que le RGPD impose à une TPE, sans jargon",
      "paragraphs": [
        "Le règlement général sur la protection des données (RGPD) s'applique dès qu'une personne est identifiable dans ce que vous traitez : client, salarié, prospect. Vous restez responsable du traitement, même lorsqu'un outil tiers le réalise. Trois points comptent le plus."
      ],
      "list": [
        "Un contrat écrit avec le fournisseur, dit contrat de sous-traitance (article 28), qui prévoit la suppression ou la restitution des données en fin de prestation.",
        "Des transferts hors Union européenne encadrés (articles 44 à 46). Les États-Unis sont jugés adéquats pour les entreprises certifiées au Data Privacy Framework, mais ce cadre est contesté devant la Cour de justice de l'Union européenne (CJUE) : vérifiez la certification de votre fournisseur ou ses clauses contractuelles types.",
        "Des sanctions pouvant aller jusqu'à 10 millions d'euros ou 2 % du chiffre d'affaires mondial pour un manquement à l'article 28. Le montant le plus élevé est retenu."
      ]
    },
    {
      "heading": "Secret professionnel : une règle à part",
      "paragraphs": [
        "L'article 226-13 du Code pénal punit d'un an d'emprisonnement et de 15 000 € d'amende la révélation d'une information secrète par une personne qui en est dépositaire par son état ou sa profession. Une telle information ne doit donc pas entrer dans une IA grand public, même payante, puisque le fournisseur reste un tiers.",
        "Les devis, les prix et les contrats relèvent d'une prudence voisine : ce sont des informations commerciales que vous ne voulez pas voir sortir de l'entreprise. Pour vos données confidentielles, la [question de la confidentialité en externalisation administrative](/blog/confidentialite-externalisation-administrative) se pose dans les mêmes termes."
      ]
    },
    {
      "heading": "Réglages des principaux outils au 3 décembre 2026",
      "paragraphs": [
        "Ces réglages ont été vérifiés au 3 décembre 2026 et peuvent changer. Vérifiez-les dans l'application avant de vous y fier, et retenez surtout le principe : désactiver l'entraînement sur les comptes personnels, ou préférer une offre professionnelle avec un accord de traitement des données (DPA)."
      ],
      "list": [
        "ChatGPT gratuit, Plus et Pro : l'entraînement est activé par défaut, à désactiver dans les contrôles de données. Les conversations temporaires ne servent pas à l'entraînement, mais peuvent être conservées jusqu'à 30 jours pour la sécurité.",
        "ChatGPT Business, Enterprise, Edu et API : pas d'entraînement par défaut, DPA disponible. La résidence des données en Europe est indiquée pour Enterprise, Edu, Healthcare et l'API, pas pour Business.",
        "Claude, comptes personnels : vous choisissez dans les paramètres si vos conversations servent à améliorer les modèles. Les offres commerciales ne servent pas à l'entraînement par défaut.",
        "Gemini grand public : si l'historique est activé, les discussions peuvent servir à l'entraînement. Dans Google Workspace, l'aide de Google indique le contraire hors autorisation ; relisez-la avant de vous engager.",
        "Microsoft Copilot avec un compte professionnel : couvert par le DPA de Microsoft, sans entraînement des modèles de base sur vos invites.",
        "Mistral, selon son centre d'aide : les offres Free, Pro et Teams servent par défaut à l'entraînement, avec possibilité de refus. Les clients Enterprise en sont exclus."
      ]
    },
    {
      "heading": "Les 7 règles simples pour une TPE",
      "paragraphs": [
        "Ces règles tiennent sur une page. Affichez-les au bureau, et relisez-les lorsqu'un nouvel outil arrive dans l'équipe. Si l'outil agit seul (mails, agenda, fichiers), complétez-les avec [la grille de ce qu'on peut confier à un agent IA](/blog/agent-ia-tpe-que-lui-confier)."
      ],
      "steps": [
        "Jamais de données sensibles (santé, données bancaires, mots de passe, pièces d'identité) ni d'informations sous secret professionnel dans une IA en ligne, même payante.",
        "Dans une version gratuite ou personnelle, aucune donnée client identifiable, et l'entraînement désactivé.",
        "Pour des données clients, une offre professionnelle sans entraînement par défaut, avec un accord de traitement des données.",
        "Pseudonymiser avant de coller : remplacer les noms, coordonnées et numéros par des balises.",
        "Relire chaque réponse. Ne pas laisser l'IA décider à la place d'un client, d'un candidat ou d'un salarié.",
        "Écrire une charte d'une page et former les personnes qui utilisent l'outil.",
        "Signaler les contenus générés par IA qui peuvent tromper, et dire clairement qu'un chatbot est une IA."
      ]
    },
    {
      "heading": "Exemple : pseudonymiser une relance avant de coller le texte",
      "paragraphs": [
        "Une entreprise du bâtiment veut faire rédiger une relance pour une facture impayée, dont le contexte est détaillé dans [l'article sur la relance de facture impayée](/blog/relance-facture-impayee). L'exemple est fictif.",
        "Avant, à ne pas coller : « Rédige une relance pour M. Jean Martin, 14 impasse des Vignes, 16100 Cognac, tél. 06 12 34 56 78, facture n° 2026-118 du 12/10/2026 de 4 860 € TTC pour la réfection de sa toiture, il nous a dit qu'il avait des soucis de santé et de chômage. »",
        "Après, à coller : « Rédige une relance courtoise, deuxième rappel, pour un client particulier [CLIENT], facture [N° FACTURE] du [DATE] d'un montant de [MONTANT] pour des travaux de couverture. Ton ferme mais bienveillant, proposer un échéancier. »",
        "Dans notre lecture, le second texte relève de la pseudonymisation, pas de l'anonymisation : la correspondance avec le client existe toujours, et un montant précis dans une petite commune peut suffire à le retrouver. Le RGPD continue donc de s'appliquer. Quatre gestes font le passage :"
      ],
      "list": [
        "Nom, adresse, téléphone et numéro de facture remplacés par des balises.",
        "Information de santé retirée : la santé est une donnée sensible au sens de l'article 9 du RGPD.",
        "Montant et date arrondis ou masqués lorsque la combinaison est unique.",
        "Vraies données réinsérées à la main dans le brouillon final, hors de l'outil."
      ]
    },
    {
      "heading": "AI Act : le calendrier au 3 décembre 2026",
      "paragraphs": [
        "Le règlement européen sur l'intelligence artificielle est applicable depuis le 2 août 2026, sauf exceptions. Selon la Commission européenne, les étapes sont les suivantes :"
      ],
      "list": [
        "2 février 2025 : pratiques interdites et obligation de maîtrise de l'IA.",
        "2 août 2025 : obligations des modèles d'IA à usage général.",
        "2 août 2026 : application générale, avec des exceptions, et règles de transparence.",
        "2 décembre 2027 : règles sur les systèmes à haut risque de l'annexe III, comme le recrutement ou la notation de personnes.",
        "2 août 2028 : haut risque intégré dans des produits réglementés (annexe I)."
      ]
    },
    {
      "heading": "AI Act : ce qui concerne vraiment une TPE qui utilise un outil",
      "paragraphs": [
        "Une TPE qui utilise un outil d'IA est, selon le texte, un déployeur. Deux articles la concernent : l'article 4 sur la maîtrise de l'IA, et l'article 50 sur la transparence, pour certains contenus seulement. Ce qui suit est une lecture du texte, pas un avis juridique.",
        "L'article 4 demande de prendre des mesures pour développer la maîtrise de l'IA chez les utilisateurs. Depuis le 27 juillet 2026, il ne garantit aucun niveau précis à chaque personne : l'exigence est allégée, pas supprimée, et il n'est assorti d'aucune amende spécifique."
      ],
      "steps": [
        "Écrire une charte d'une page : outils autorisés, données interdites, relecture obligatoire des réponses.",
        "Organiser une courte formation : règles internes, limites de l'IA, vérification des réponses. Les [usages concrets pour les artisans](/blog/ia-pour-artisans-exemples-concrets) donnent des pistes.",
        "Pour un contenu d'intérêt public généré par IA, signaler ce recours, sauf relecture humaine avec responsabilité éditoriale assumée. Un article relu et assumé par l'entreprise entre en principe dans cette exception.",
        "Si un chatbot est installé sur votre site, indiquer clairement qu'il s'agit d'une IA. Cette obligation pèse d'abord sur le fournisseur de l'outil : à faire vérifier."
      ]
    },
    {
      "heading": "Ce qui reste incertain au 3 décembre 2026",
      "paragraphs": [
        "Les points suivants ne doivent pas être présentés comme acquis."
      ],
      "list": [
        "Les dates issues du règlement modificatif (UE) 2026/1744, dit omnibus, sont celles publiées par la Commission européenne ; certaines précisions de détail restent à confirmer.",
        "Les autorités françaises de contrôle de l'AI Act restent à désigner définitivement. Le projet de loi a été adopté par le Sénat le 18 février 2026, sans étape ultérieure visible.",
        "La base légale pour envoyer des données clients à une IA n'est pas détaillée par la CNIL. Lecture prudente : si l'outil sert une finalité existante, comme répondre à un client, la base légale reste celle du traitement d'origine.",
        "L'exemption du registre des traitements (article 30 du RGPD) est limitée : une TPE ne doit pas supposer qu'elle en est dispensée."
      ]
    }
  ],
  "faq": [
    {
      "question": "Peut-on mettre des données clients dans ChatGPT ?",
      "answer": "Pas dans une version gratuite ou personnelle : la CNIL recommande d'éviter les données personnelles dans ces outils, et l'ANSSI demande de proscrire les données sensibles. Avec une offre professionnelle encadrée par un accord de traitement des données, seules les informations nécessaires à la tâche doivent être saisies."
    },
    {
      "question": "ChatGPT est-il conforme au RGPD ?",
      "answer": "La conformité dépend de l'offre choisie, du contrat signé et de ce que vous saisissez, pas de l'outil seul. Dans une TPE, c'est vous qui restez responsable du traitement, donc vérifiez le contrat de sous-traitance et les réglages avant de l'utiliser pour des données clients."
    },
    {
      "question": "Qui est responsable si un salarié colle des données clients dans ChatGPT ?",
      "answer": "En principe, l'organisme reste responsable des mauvais usages de son personnel, selon la CNIL. Elle recommande donc de former les salariés et de fixer par écrit les usages autorisés et interdits."
    },
    {
      "question": "Comment empêcher ChatGPT d'utiliser mes conversations pour s'entraîner ?",
      "answer": "Sur un compte personnel, il faut désactiver l'amélioration du modèle pour tout le monde dans les contrôles de données de l'application. Les réglages changent, alors vérifiez la [page d'aide d'OpenAI sur les contrôles de données](https://help.openai.com/en/articles/7730893-data-controls-faq)."
    },
    {
      "question": "Quelle différence entre ChatGPT gratuit, Plus et Business pour la confidentialité ?",
      "answer": "Sur les comptes gratuit et Plus, l'entraînement est activé par défaut et doit être coupé à la main. Business, Enterprise, Edu et l'API n'entraînent pas leurs modèles par défaut et proposent un accord de traitement des données, mais la résidence européenne n'est indiquée que pour Enterprise, Edu, Healthcare et l'API."
    },
    {
      "question": "L'AI Act s'applique-t-il à ma petite entreprise si j'utilise juste ChatGPT ?",
      "answer": "Oui, au moins en partie : l'article 4 demande de prendre des mesures pour développer la maîtrise de l'IA de vos équipes. L'article 50 ne vous concerne directement que pour certains contenus, comme les hypertrucages ou les textes générés publiés sur un sujet d'intérêt public."
    },
    {
      "question": "Faut-il former ses salariés à l'IA ?",
      "answer": "L'article 4 de l'AI Act impose des mesures de maîtrise de l'IA, sans garantir de niveau précis à chaque personne et sans amende spécifique. Pour une petite équipe, une courte formation et une charte écrite constituent un point de départ concret."
    }
  ],
  "sources": [
    {
      "label": "CNIL : questions-réponses sur l'utilisation d'un système d'IA générative, 18 juillet 2024 (vérifié le 03/12/2026)",
      "url": "https://cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative"
    },
    {
      "label": "ANSSI : recommandations de sécurité pour un système d'IA générative, ANSSI-PA-102 (vérifié le 03/12/2026)",
      "url": "https://messervices.cyber.gouv.fr/documents-guides/Recommandations_de_s%C3%A9curit%C3%A9_pour_un_syst%C3%A8me_d_IA_g%C3%A9n%C3%A9rative.pdf"
    },
    {
      "label": "ANSSI : sécuriser un système d'IA agentique, 30 octobre 2026 (vérifié le 03/12/2026)",
      "url": "https://messervices.cyber.gouv.fr/documents-guides/anssi_essentiels_ia-agentique_v1.0.pdf"
    },
    {
      "label": "Commission européenne : calendrier d'application du règlement sur l'IA (vérifié le 03/12/2026)",
      "url": "https://digital-strategy.ec.europa.eu/fr/policies/regulatory-framework-ai"
    },
    {
      "label": "Commission européenne, AI Act Service Desk : article 4, maîtrise de l'IA (vérifié le 03/12/2026)",
      "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4"
    }
  ],
  "related": ["confidentialite-externalisation-administrative", "ia-pour-artisans-exemples-concrets", "assistant-ia-tpe-utilite"]
};
