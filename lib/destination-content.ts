/**
 * Editorial content for the individual destination landing pages
 * (/destinations/[slug]). Complements lib/destinations.ts (cards data):
 * same slugs, deeper content. Budgets are indicative, per person, and always
 * presented as starting points — the real offer is the personalised quote.
 */

export type DestinationContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  introTitle: string;
  intro: string[];
  highlights: { title: string; text: string }[];
  bestSeason: string;
  idealDuration: string;
  budgetFrom: number;
  faq: { question: string; answer: string }[];
};

const coupsDeCoeurContent: Record<string, DestinationContent> = {
  "new-york": {
    slug: "new-york",
    metaTitle: "Voyage sur mesure à New York",
    metaDescription:
      "Partez à New York avec Rêves de Voyages : séjour sur mesure, hôtels bien situés, conseils d’experte et bonnes adresses. Devis gratuit depuis Rennes.",
    heroSubtitle: "Gratte-ciel, quartiers et spectacles, à votre rythme",
    introTitle: "Pourquoi partir à New York ?",
    intro: [
      "Première fois à Manhattan ou énième visite : la ville change sans cesse. Entre les grands classiques (Times Square, Central Park, la statue de la Liberté) et les quartiers qui montent, Brooklyn en tête, mieux vaut savoir où aller.",
      "Nous construisons votre séjour selon vos envies : l’hôtel au bon emplacement (le nerf de la guerre à New York), les pass qui valent vraiment le coup, les réservations à faire des semaines à l’avance et les adresses que l’on ne trouve pas dans les guides.",
    ],
    highlights: [
      {
        title: "Manhattan d’en haut",
        text: "Empire State Building au coucher du soleil, Top of the Rock face à Central Park ou SUMMIT One Vanderbilt : choisir son observatoire, c’est déjà voyager.",
      },
      {
        title: "Brooklyn et ses quartiers",
        text: "Traverser le pont de Brooklyn à pied au lever du jour, flâner à Williamsburg et Dumbo : l’autre visage de New York, créatif et attachant.",
      },
      {
        title: "Comédies musicales à Broadway",
        text: "Une soirée à Broadway se prépare : nous vous aidons à choisir le spectacle et à réserver les bonnes places au bon prix.",
      },
      {
        title: "La ville verte",
        text: "Central Park à vélo, la High Line au-dessus de Chelsea, les ferries vers Staten Island : New York se découvre aussi au grand air.",
      },
    ],
    bestSeason:
      "Mai-juin et septembre-octobre pour la douceur, décembre pour la magie de Noël : chaque saison a son New York.",
    idealDuration: "5 à 8 jours",
    budgetFrom: 1400,
    faq: [
      {
        question: "Quelles formalités pour partir à New York ?",
        answer:
          "Un passeport valide et une autorisation ESTA (à demander en ligne au moins 72 h avant le départ) suffisent pour un séjour touristique de moins de 90 jours. Nous vérifions vos formalités avec vous avant la réservation.",
      },
      {
        question: "Quel budget prévoir pour un séjour à New York ?",
        answer:
          "Comptez à partir de 1 400 € par personne pour un séjour de 5 ou 6 jours (vols et hôtel bien situé), selon la saison et la catégorie d’hébergement. Le devis personnalisé affine ce budget selon vos envies.",
      },
      {
        question: "Quel quartier choisir pour dormir à New York ?",
        answer:
          "Midtown pour tout faire à pied, Chelsea ou SoHo pour le charme, Brooklyn pour l’ambiance locale et des tarifs plus doux. Nous vous orientons selon votre programme et votre budget.",
      },
    ],
  },
  "sicile-orientale": {
    slug: "sicile-orientale",
    metaTitle: "Voyage sur mesure en Sicile orientale",
    metaDescription:
      "La Sicile orientale avec Rêves de Voyages : Taormine, l’Etna, Syracuse et Noto en liberté ou en circuit sur mesure. Devis gratuit depuis Rennes.",
    heroSubtitle: "Baroque, volcans et dolce vita",
    introTitle: "Pourquoi partir en Sicile orientale ?",
    intro: [
      "De Taormine, suspendue entre mer et Etna, aux ruelles baroques de Noto et de Raguse, la Sicile orientale concentre le meilleur de l’île : des paysages spectaculaires, un patrimoine classé par l’Unesco et une cuisine qui vaut à elle seule le voyage.",
      "En autotour, en circuit privé avec chauffeur ou en séjour rayonnant depuis une adresse de charme, nous composons votre itinéraire, avec nos maisons d’hôtes préférées, nos tables testées et les visites qui valent le détour.",
    ],
    highlights: [
      {
        title: "Taormine et son théâtre antique",
        text: "Sur la côte ionienne, le théâtre gréco-romain face à l’Etna, les jardins de la villa Comunale et l’Isola Bella en contrebas.",
      },
      {
        title: "L’ascension de l’Etna",
        text: "Le plus haut volcan actif d’Europe se gravit en 4×4, à pied ou en téléphérique, dans un paysage lunaire. En prime, une dégustation de vins de l’Etna.",
      },
      {
        title: "Syracuse et Ortigia",
        text: "La ville de Cicéron et son île historique : marché animé, duomo baroque posé sur un temple grec, bains de mer au pied des remparts.",
      },
      {
        title: "Le baroque du Val di Noto",
        text: "Noto, Modica, Raguse Ibla : un triangle d’or baroque reconstruit après le séisme de 1693, entre granités d’amande et chocolat aztèque.",
      },
    ],
    bestSeason:
      "Avril à juin et septembre-octobre : chaleur douce, lumière superbe et sites paisibles. L’été pour les amoureux de la mer.",
    idealDuration: "7 à 10 jours",
    budgetFrom: 1200,
    faq: [
      {
        question: "Faut-il louer une voiture en Sicile orientale ?",
        answer:
          "C’est la formule la plus libre pour rayonner entre Catane, Taormine, Syracuse et le Val di Noto. Si vous préférez ne pas conduire, nous organisons des circuits privés avec chauffeur ou des excursions à la journée.",
      },
      {
        question: "Quel budget pour un voyage en Sicile ?",
        answer:
          "À partir de 1 200 € par personne pour une semaine en autotour (vols, voiture, hébergements de charme avec petit-déjeuner), selon la saison. Le sur-mesure permet d’ajuster chaque poste.",
      },
      {
        question: "La Sicile orientale convient-elle à un voyage en famille ?",
        answer:
          "Parfaitement : plages de sable, visites courtes et vivantes, cuisine adorée des enfants et distances raisonnables. Nous adaptons le rythme et les étapes à l’âge de vos enfants.",
      },
    ],
  },
  vietnam: {
    slug: "vietnam",
    metaTitle: "Voyage sur mesure au Vietnam",
    metaDescription:
      "Le Vietnam sur mesure avec Rêves de Voyages : baie d’Halong, rizières de Sapa, Hoi An et delta du Mékong. Circuit personnalisé, devis gratuit depuis Rennes.",
    heroSubtitle: "Du delta du Mékong à la baie d’Halong",
    introTitle: "Pourquoi partir au Vietnam ?",
    intro: [
      "Peu de pays offrent autant de contrastes : les pitons karstiques de la baie d’Halong, les rizières en terrasse du Tonkin, les lanternes de Hoi An, l’énergie de Hanoï et de Saïgon, la douceur du delta du Mékong. Le Vietnam se découvre du nord au sud, à votre rythme.",
      "Avec nos partenaires francophones sur place, nous créons votre itinéraire : guides privés, jonque de charme dans la baie, nuits chez l’habitant ou adresses d’exception, rencontres hors des sentiers battus.",
    ],
    highlights: [
      {
        title: "La baie d’Halong en jonque",
        text: "Une nuit à bord d’une jonque traditionnelle au cœur des 2 000 pitons calcaires : préférez les baies de Lan Ha ou de Bai Tu Long, moins fréquentées.",
      },
      {
        title: "Les rizières du Haut-Tonkin",
        text: "Sapa, Mu Cang Chai ou Pu Luong : randonnées douces entre villages des minorités ethniques et amphithéâtres de rizières sculptées à flanc de montagne.",
      },
      {
        title: "Hoi An, la romantique",
        text: "Maisons jaunes, lampions et tailleurs réputés, dans une vieille ville classée par l’Unesco.",
      },
      {
        title: "Le delta du Mékong",
        text: "Marchés flottants, vergers luxuriants et vie au fil de l’eau : le grenier du Vietnam se découvre en sampan, de préférence tôt le matin.",
      },
    ],
    bestSeason:
      "Décembre à avril pour le sud ; février à août pour le centre (Hué, Hoi An), à éviter d’octobre à décembre (pluies et typhons) ; septembre-novembre et mars-mai pour le nord. Nous calons l’itinéraire sur les saisons de chaque région.",
    idealDuration: "12 à 18 jours",
    budgetFrom: 2200,
    faq: [
      {
        question: "Faut-il un visa pour le Vietnam ?",
        answer:
          "Les ressortissants français sont exemptés de visa pour les séjours courts ; au-delà, l’e-visa s’obtient en ligne en quelques jours. Nous vous confirmons les formalités en vigueur au moment de la réservation.",
      },
      {
        question: "Quel budget pour un circuit au Vietnam ?",
        answer:
          "À partir de 2 200 € par personne pour un circuit privé de deux semaines (vols internationaux, guides francophones, hébergements de charme, jonque dans la baie d’Halong), selon saison et prestations.",
      },
      {
        question: "Le Vietnam est-il adapté à un premier voyage en Asie ?",
        answer:
          "C’est même l’une des meilleures portes d’entrée : accueil chaleureux, circuits rodés, cuisine accessible et grande sécurité. Un itinéraire bien construit rend le voyage très fluide.",
      },
    ],
  },
  australie: {
    slug: "australie",
    metaTitle: "Voyage sur mesure en Australie",
    metaDescription:
      "L’Australie sur mesure avec Rêves de Voyages : Sydney, la Grande Barrière de corail, Uluru et la côte ouest. Autotour ou circuit privé, devis gratuit.",
    heroSubtitle: "Le grand voyage, de Sydney à Uluru",
    introTitle: "Pourquoi partir en Australie ?",
    intro: [
      "Plonger sur la Grande Barrière de corail, regarder le soleil se coucher sur Uluru, longer la Great Ocean Road, croiser kangourous et koalas en liberté, profiter de Sydney et de Melbourne : un continent entier à apprivoiser.",
      "Parce qu’on ne part pas aux antipodes sur un coup de tête, nous construisons votre itinéraire étape par étape : le bon sens de visite selon la saison, les vols intérieurs bien enchaînés, les lodges et adresses qui font la différence, et le rythme juste pour profiter sans courir.",
    ],
    highlights: [
      {
        title: "Sydney et sa baie",
        text: "L’Opéra, le Harbour Bridge, les plages de Bondi et Manly : une entrée en matière spectaculaire, entre océan et gratte-ciel.",
      },
      {
        title: "La Grande Barrière de corail",
        text: "Depuis Cairns ou Port Douglas, plongée ou snorkeling sur le plus grand récif corallien du monde, avec les forêts tropicales du Daintree juste à côté.",
      },
      {
        title: "Uluru et le Centre rouge",
        text: "Le monolithe sacré des Anangu au lever du soleil, les dômes de Kata Tjuta et le silence du désert : le cœur spirituel de l’Australie.",
      },
      {
        title: "La Great Ocean Road",
        text: "Douze Apôtres, plages sauvages et forêts d’eucalyptus : l’une des plus belles routes du monde, au départ de Melbourne.",
      },
    ],
    bestSeason:
      "Septembre à novembre et mars à mai pour combiner sud et nord dans de bonnes conditions : nous adaptons l’itinéraire à vos dates.",
    idealDuration: "3 semaines et plus",
    budgetFrom: 3500,
    faq: [
      {
        question: "Combien de temps faut-il pour visiter l’Australie ?",
        answer:
          "En trois semaines, vous pouvez combiner Sydney, la Barrière de corail, le Centre rouge et Melbourne. Deux semaines suffisent pour la côte est. Nous choisissons ensemble l’essentiel selon vos envies.",
      },
      {
        question: "Quel budget pour un voyage en Australie ?",
        answer:
          "À partir de 3 500 € par personne pour trois semaines (vols internationaux et intérieurs, voiture, hébergements), selon la saison et le niveau de confort. Un devis précis se construit avec votre itinéraire.",
      },
      {
        question: "Faut-il un visa pour l’Australie ?",
        answer:
          "Oui, l’eVisitor (gratuit) s’obtient en ligne avant le départ pour les séjours touristiques jusqu’à 3 mois. Nous vous guidons dans la démarche au moment de la réservation.",
      },
    ],
  },
  "polynesie-francaise": {
    slug: "polynesie-francaise",
    metaTitle: "Voyage sur mesure en Polynésie française",
    metaDescription:
      "La Polynésie avec Rêves de Voyages : Tahiti, Moorea, Bora Bora et les Tuamotu. Voyage de noces et combinés d’îles sur mesure, devis gratuit depuis Rennes.",
    heroSubtitle: "Lagons turquoise et bungalows sur pilotis",
    introTitle: "Pourquoi partir en Polynésie française ?",
    intro: [
      "Tahiti, Moorea, Bora Bora, Rangiroa… Ces noms font rêver depuis toujours, et la réalité est à la hauteur : lagons d’un bleu intense, pensions de famille accueillantes ou hôtels de luxe, culture polynésienne vivante et générosité des habitants.",
      "Spécialistes des voyages de noces et des grands combinés d’îles, nous composons votre périple : le bon équilibre entre îles de la Société et atolls des Tuamotu, les pensions et hôtels adaptés à votre budget, les vols inter-îles et les activités à ne pas manquer.",
    ],
    highlights: [
      {
        title: "Bora Bora, la mythique",
        text: "Son lagon aux mille nuances de bleu et le mont Otemanu : la carte postale de la Polynésie, à voir au moins une fois depuis un bungalow sur pilotis.",
      },
      {
        title: "Moorea, l’île sœur",
        text: "À 30 minutes de ferry de Tahiti : baies spectaculaires, plantations d’ananas, raies et requins pointes noires dans un lagon accessible.",
      },
      {
        title: "Les Tuamotu, paradis des plongeurs",
        text: "Rangiroa, Fakarava et leurs passes classées réserve de biosphère : murs de requins gris, dauphins et jardins de corail intacts.",
      },
      {
        title: "La culture polynésienne",
        text: "Danse, tatouage, va’a et ukulélé : au-delà des lagons, une culture vivante à rencontrer dans les pensions de famille et sur les marchés.",
      },
    ],
    bestSeason:
      "Mai à octobre : saison sèche, alizés doux et lumière idéale. Les mariés apprécient aussi novembre, plus calme et souvent plus doux côté tarifs.",
    idealDuration: "12 à 16 jours",
    budgetFrom: 4500,
    faq: [
      {
        question: "Quel budget pour un voyage en Polynésie ?",
        answer:
          "À partir de 4 500 € par personne pour un combiné de 3 îles en pensions et hôtels 3 ou 4 étoiles (vols internationaux et inter-îles inclus). Les voyages de noces en resorts avec pilotis se situent plutôt entre 6 000 et 9 000 € par personne.",
      },
      {
        question: "Combien d’îles visiter en un séjour ?",
        answer:
          "Sur deux semaines, trois ou quatre îles, c’est l’équilibre idéal : au-delà, on passe son temps en transferts. Associer les îles de la Société et les Tuamotu donne le plus beau contraste entre lagon et océan.",
      },
      {
        question: "La Polynésie, seulement pour les voyages de noces ?",
        answer:
          "Pas du tout : familles, plongeurs et amoureux de nature y trouvent leur bonheur, notamment en pensions de famille, bien plus abordables que les resorts. Nous adaptons la formule à votre projet.",
      },
    ],
  },
  "croisiere-sur-le-nil": {
    slug: "croisiere-sur-le-nil",
    metaTitle: "Croisière sur le Nil, sur mesure",
    metaDescription:
      "Croisière sur le Nil avec Rêves de Voyages : Louxor, Assouan, temples et vallée des Rois, en bateau 5★ ou dahabieh de charme. Devis gratuit depuis Rennes.",
    heroSubtitle:
      "Remonter le fleuve des pharaons, au fil de 5 000 ans d’histoire",
    introTitle: "Pourquoi choisir une croisière sur le Nil ?",
    intro: [
      "Entre Louxor et Assouan, les rives du Nil forment un immense musée à ciel ouvert : Karnak et la vallée des Rois, Edfou, Kom Ombo, Philae…",
      "Bateau 5 étoiles avec pont-piscine, dahabieh intimiste à voile ou combiné Le Caire et croisière : nous choisissons avec vous la formule, la meilleure saison et l’égyptologue francophone qui donnera vie aux temples.",
    ],
    highlights: [
      {
        title: "Louxor et la vallée des Rois",
        text: "Karnak et ses forêts de colonnes, les tombeaux peints de la rive ouest, Hatchepsout : la plus grande concentration de merveilles d’Égypte.",
      },
      {
        title: "Les temples du fleuve",
        text: "Edfou dédié à Horus, Kom Ombo le temple double, Philae sauvé des eaux : les escales mythiques de la croisière, souvent au lever du jour.",
      },
      {
        title: "Assouan la nubienne",
        text: "Felouques autour de l’île Éléphantine, jardins de Kitchener, villages nubiens colorés et l’excursion vers Abou Simbel.",
      },
      {
        title: "La vie à bord",
        text: "Thé à la menthe au coucher du soleil, rives qui défilent au rythme lent du fleuve : ici, on prend son temps.",
      },
    ],
    bestSeason:
      "Octobre à avril : ciel limpide et chaleur douce. L’été est très chaud mais offre des tarifs attractifs pour les amateurs avertis.",
    idealDuration: "8 à 12 jours",
    budgetFrom: 1500,
    faq: [
      {
        question: "Bateau de croisière ou dahabieh : que choisir ?",
        answer:
          "Le bateau 5★ offre confort et animations à prix doux ; la dahabieh, voilier d’une dizaine de cabines, privilégie le charme et les escales confidentielles. Deux ambiances, deux budgets : nous vous aidons à trancher.",
      },
      {
        question: "Quel budget pour une croisière sur le Nil ?",
        answer:
          "À partir de 1 500 € par personne pour 8 jours en pension complète sur un bateau 5★, vols et excursions guidées inclus. Comptez davantage pour une dahabieh ou un combiné avec Le Caire et Abou Simbel.",
      },
      {
        question: "Faut-il un visa pour l’Égypte ?",
        answer:
          "Oui : l’e-visa s’obtient en ligne avant le départ (ou à l’arrivée dans certains cas). Passeport valide 6 mois après le retour. Nous vous accompagnons dans ces démarches.",
      },
    ],
  },
};

const autresDestinationsContent: Record<string, DestinationContent> = {
  "ile-maurice": {
    slug: "ile-maurice",
    metaTitle: "Voyage sur mesure à l’île Maurice",
    metaDescription:
      "L’île Maurice avec Rêves de Voyages : plages, lagons, Morne Brabant et douceur créole. Séjour ou voyage de noces sur mesure, devis gratuit depuis Rennes.",
    heroSubtitle: "Lagons émeraude et douceur créole : l’île de l’hospitalité",
    introTitle: "Pourquoi partir à l’île Maurice ?",
    intro: [
      "Maurice a ce don rare de plaire à tout le monde : plages de sable blanc ourlées de filaos, lagons paisibles, montagnes spectaculaires comme le Morne Brabant, terres aux sept couleurs de Chamarel, et surtout une hospitalité créole qui donne envie de revenir avant même d’être reparti.",
      "Chaque côte a son caractère : le nord animé et ses grands hôtels, l’est et ses plages immaculées, le sud sauvage autour de Blue Bay, l’ouest et ses couchers de soleil face au Morne. Nous choisissons avec vous la région, l’hôtel et le rythme qui correspondent à votre projet, qu’il s’agisse d’une lune de miel, de vacances en famille ou de pur farniente.",
    ],
    highlights: [
      {
        title: "Le Morne Brabant",
        text: "Montagne classée par l’Unesco plongeant dans l’un des plus beaux lagons de l’île : à gravir au lever du jour.",
      },
      {
        title: "Chamarel et le sud sauvage",
        text: "Les terres aux sept couleurs, la cascade de Chamarel et le parc des gorges de Rivière Noire : le visage volcanique et verdoyant de Maurice.",
      },
      {
        title: "Lagons et activités nautiques",
        text: "Snorkeling à Blue Bay, sorties dauphins à Tamarin, catamaran vers les îlots du nord : le lagon mauricien se découvre dans l’eau autant que depuis la plage.",
      },
      {
        title: "La culture créole",
        text: "Marché de Port-Louis, maisons coloniales, cuisine de rue indo-mauricienne et séga : une douceur de vivre métissée.",
      },
    ],
    bestSeason:
      "Avril-mai et septembre à novembre : saison douce et sèche, mer calme et tarifs plus doux qu’aux fêtes. L’île se visite toute l’année.",
    idealDuration: "10 à 14 jours",
    budgetFrom: 1800,
    faq: [
      {
        question: "Quelle côte choisir à l’île Maurice ?",
        answer:
          "Le nord pour l’animation et les infrastructures, l’est pour les plus belles plages et les hôtels d’exception, l’ouest pour les couchers de soleil et les activités nautiques, le sud pour sa côte plus sauvage. Nous vous orientons selon la saison et votre style de voyage.",
      },
      {
        question: "Quel budget pour un séjour à l’île Maurice ?",
        answer:
          "À partir de 1 800 € par personne pour 10 jours en hôtel 4★ avec petits-déjeuners, vols inclus. Les formules tout compris et les 5★ pieds dans l’eau se situent plutôt entre 2 500 et 4 000 € par personne.",
      },
      {
        question: "Faut-il un visa pour l’île Maurice ?",
        answer:
          "Non : pour les ressortissants français, un passeport valide couvrant la durée du séjour et un billet retour suffisent pour un séjour touristique. L’anglais et le français sont parlés partout, un dépaysement sans barrière de langue.",
      },
    ],
  },
  seychelles: {
    slug: "seychelles",
    metaTitle: "Voyage sur mesure aux Seychelles",
    metaDescription:
      "Les Seychelles avec Rêves de Voyages : Mahé, Praslin, La Digue et leurs plages de rêve. Combiné d’îles sur mesure, devis gratuit depuis Rennes.",
    heroSubtitle: "Granit sculpté et sable blanc",
    introTitle: "Pourquoi partir aux Seychelles ?",
    intro: [
      "Les Seychelles ne ressemblent à aucune autre destination balnéaire : ici, les plages sont bordées de blocs de granit rose sculptés par les éléments, la végétation descend jusqu’au sable et les tortues géantes se promènent en liberté. Un archipel préservé, à 8 heures de vol et avec un faible décalage horaire.",
      "Le combiné d’îles est la formule reine : Mahé et ses montagnes, Praslin et sa vallée de Mai classée par l’Unesco, La Digue et ses plages mythiques à parcourir à vélo. Nous composons votre itinéraire entre hôtels de charme, maisons d’hôtes créoles et adresses d’exception.",
    ],
    highlights: [
      {
        title: "Anse Source d’Argent",
        text: "À La Digue, la plage la plus photographiée du monde : blocs de granit, eau turquoise peu profonde et lumière dorée en fin de journée.",
      },
      {
        title: "La vallée de Mai, à Praslin",
        text: "Forêt primaire classée par l’Unesco, royaume du coco de mer et du perroquet noir.",
      },
      {
        title: "Mahé et ses 65 plages",
        text: "Entre le marché de Victoria, les routes de montagne du parc du Morne Seychellois et les criques secrètes du sud, l’île principale surprend.",
      },
      {
        title: "Snorkeling et tortues",
        text: "Les réserves marines de Sainte-Anne et de l’île Cocos regorgent de poissons tropicaux ; les tortues croisent régulièrement les nageurs.",
      },
    ],
    bestSeason:
      "Avril-mai et octobre-novembre, aux intersaisons : mer calme, lumière superbe et affluence modérée. Agréable toute l’année (27 °C en moyenne).",
    idealDuration: "10 à 15 jours",
    budgetFrom: 2500,
    faq: [
      {
        question:
          "Quelles îles choisir pour un premier voyage aux Seychelles ?",
        answer:
          "Mahé, Praslin et La Digue forment le combiné idéal : liaisons faciles en ferry, trois ambiances complémentaires et les plus belles plages de l’archipel. Comptez au moins trois nuits par île pour en profiter.",
      },
      {
        question: "Quel budget pour un voyage aux Seychelles ?",
        answer:
          "À partir de 2 500 € par personne pour 10 jours en combiné de 2 ou 3 îles (vols, ferries, hôtels de charme avec petit-déjeuner). Les maisons d’hôtes créoles permettent de découvrir l’archipel pour un budget moins élevé que ne le laisse croire sa réputation.",
      },
      {
        question: "Quand partir aux Seychelles ?",
        answer:
          "Les intersaisons (avril-mai, octobre-novembre) offrent les meilleures conditions : mer d’huile et chaleur douce. Notre article « Quand partir aux Seychelles ? » détaille la météo saison par saison. Demandez-nous conseil selon vos dates.",
      },
    ],
  },
  thailande: {
    slug: "thailande",
    metaTitle: "Voyage sur mesure en Thaïlande",
    metaDescription:
      "La Thaïlande avec Rêves de Voyages : Bangkok, temples du nord, plages de Krabi et îles du sud. Circuit et séjour sur mesure, devis gratuit depuis Rennes.",
    heroSubtitle: "Temples dorés, sourires et plages de sable blanc",
    introTitle: "Pourquoi partir en Thaïlande ?",
    intro: [
      "La Thaïlande porte bien son surnom de pays du sourire : entre les temples étincelants de Bangkok, les montagnes du nord autour de Chiang Mai, les marchés flottants et les plages bordées de falaises karstiques du sud, elle offre un concentré d’Asie. On y est bien accueilli, on y circule facilement et le budget reste étonnamment doux.",
      "Circuit culturel au nord puis farniente dans les îles, ou séjour balnéaire ponctué d’escapades : nous trouvons avec vous le bon équilibre, grâce à nos guides francophones, nos hôtels testés et des étapes à l’écart des foules.",
    ],
    highlights: [
      {
        title: "Bangkok la foisonnante",
        text: "Le Grand Palais et le Bouddha d’émeraude, les klongs en bateau-taxi, la cuisine de rue de Chinatown : une capitale trépidante.",
      },
      {
        title: "Chiang Mai et le nord",
        text: "Temples de teck, marchés nocturnes, rencontres avec les artisans et, dans les montagnes, des refuges qui prennent soin des éléphants.",
      },
      {
        title: "Krabi et la mer d’Andaman",
        text: "Railay et ses falaises, les îles Phi Phi, la paisible Koh Lanta : des paysages karstiques parmi les plus spectaculaires du monde.",
      },
      {
        title: "La cuisine thaïe",
        text: "Pad thaï au wok brûlant, curry vert, mangue au riz gluant : on en goûte partout, du marché de rue au cours de cuisine.",
      },
    ],
    bestSeason:
      "Novembre à février : saison sèche et chaleur agréable sur la côte d’Andaman (Phuket, Krabi) et dans le nord, où les brûlis dégradent l’air de fin février à avril. Les îles du golfe (Koh Samui) suivent un calendrier décalé, plus clément de février à août.",
    idealDuration: "12 à 16 jours",
    budgetFrom: 1900,
    faq: [
      {
        question: "Faut-il un visa pour la Thaïlande ?",
        answer:
          "Les ressortissants français sont exemptés de visa pour les séjours touristiques courts (passeport valide 6 mois après le retour). Nous confirmons les conditions en vigueur au moment de la réservation.",
      },
      {
        question: "Quel budget pour un voyage en Thaïlande ?",
        answer:
          "À partir de 1 900 € par personne pour deux semaines combinant circuit au nord et plages au sud (vols internationaux et intérieurs, hôtels de charme, guides francophones). La Thaïlande offre un rapport qualité-prix exceptionnel.",
      },
      {
        question: "Circuit organisé ou voyage en liberté ?",
        answer:
          "Les deux se font très bien : le pays est sûr et rodé au tourisme. Nous recommandons souvent un circuit privé avec guide au nord pour la richesse culturelle, puis la liberté totale dans les îles du sud.",
      },
    ],
  },
  japon: {
    slug: "japon",
    metaTitle: "Voyage sur mesure au Japon",
    metaDescription:
      "Le Japon sur mesure avec Rêves de Voyages : Tokyo, Kyoto, Alpes japonaises, ryokans et onsen. Circuit personnalisé, devis gratuit depuis Rennes.",
    heroSubtitle:
      "Temples millénaires, grandes villes modernes et art de vivre",
    introTitle: "Pourquoi partir au Japon ?",
    intro: [
      "Aucun pays ne ressemble au Japon. En quelques heures de train, on passe des carrefours géants de Tokyo aux ruelles de bois de Kyoto, d’un jardin zen à une auberge de montagne où l’on dîne en yukata avant de se plonger dans une source chaude. Le pays est d’une sécurité rare, d’une propreté étonnante et d’une politesse qui marque tous les voyageurs.",
      "Pour un premier voyage, la langue et l’organisation peuvent intimider : trains, réservations de ryokans, choix des étapes. C’est là que nous intervenons, avec un itinéraire fluide, des hébergements choisis et des guides francophones aux étapes où ils sont vraiment utiles.",
    ],
    highlights: [
      {
        title: "Tokyo, la ville-monde",
        text: "Shibuya et ses foules, le sanctuaire Meiji au cœur de la forêt, les ruelles d’Asakusa et les quartiers branchés : une capitale qui se découvre quartier par quartier.",
      },
      {
        title: "Kyoto et Nara",
        text: "Plus de 1 600 temples, le quartier des geishas de Gion, les milliers de portiques rouges du Fushimi Inari et les cerfs en liberté de Nara : le cœur historique du pays.",
      },
      {
        title: "Les Alpes japonaises",
        text: "Takayama et ses maisons de marchands, les fermes aux toits de chaume de Shirakawa-go, Kanazawa et son jardin Kenroku-en : le Japon des campagnes.",
      },
      {
        title: "Ryokans et onsen",
        text: "Une nuit dans une auberge traditionnelle, avec tatamis, dîner kaiseki et bain dans les sources chaudes : l’expérience que nos voyageurs citent le plus souvent au retour.",
      },
    ],
    bestSeason:
      "Fin mars à mai pour les cerisiers en fleurs et la douceur du printemps ; octobre et novembre pour les couleurs d’automne. Juin et début juillet sont pluvieux, l’été est chaud et humide, et les typhons touchent surtout août et septembre.",
    idealDuration: "14 à 18 jours",
    budgetFrom: 3790,
    faq: [
      {
        question: "Faut-il un visa pour le Japon ?",
        answer:
          "Les ressortissants français sont exemptés de visa pour les séjours touristiques de moins de 90 jours, avec un passeport valide pendant tout le séjour. Nous vous confirmons les formalités en vigueur au moment de la réservation.",
      },
      {
        question: "Quel budget pour un voyage au Japon ?",
        answer:
          "À partir de 3 790 € par personne en chambre double, pour 14 jours (vols internationaux, trains entre les étapes, 11 nuits d’hôtel avec petits déjeuners dont une nuit en ryokan à Hakone, assistance 7 jours sur 7), selon saison. Les visites sont en supplément. Le printemps et l’automne sont les périodes les plus demandées et les plus chères.",
      },
      {
        question: "Le Japan Rail Pass est-il toujours intéressant ?",
        answer:
          "Plus forcément, depuis la forte hausse de son prix en octobre 2023. Selon votre itinéraire, des billets à l’unité ou des pass régionaux reviennent souvent moins cher : nous faisons le calcul pour vous.",
      },
    ],
  },
  grece: {
    slug: "grece",
    metaTitle: "Voyage sur mesure en Grèce",
    metaDescription:
      "La Grèce sur mesure avec Rêves de Voyages : Athènes, combiné d’îles des Cyclades, Péloponnèse et Météores. Séjour personnalisé, devis gratuit depuis Rennes.",
    heroSubtitle: "Îles blanches, mer turquoise et trésors de l’Antiquité",
    introTitle: "Pourquoi partir en Grèce ?",
    intro: [
      "À un peu plus de trois heures de vol de Paris, la Grèce offre ce que l’on attend d’un été réussi : des villages blanchis à la chaux, des criques aux eaux limpides, des tavernes les pieds dans l’eau et des sites antiques parmi les plus célèbres du monde. Sans passeport, avec l’euro, et pourtant le dépaysement est total.",
      "Le vrai défi, c’est de choisir. Plus de 200 îles habitées, des ferries aux horaires qui changent selon la saison, des hébergements qui se remplissent très tôt : nous construisons votre combiné d’îles dans le bon ordre, avec des liaisons réalistes et des adresses à taille humaine.",
    ],
    highlights: [
      {
        title: "Athènes et l’Acropole",
        text: "Le Parthénon au lever du jour, le musée de l’Acropole, les ruelles de Plaka et les toits-terrasses : deux jours pour commencer en beauté.",
      },
      {
        title: "Le combiné Cyclades",
        text: "Santorin et sa caldeira, Naxos, Paros, Milos et ses criques sculptées : deux ou trois îles bien choisies valent mieux que cinq en courant.",
      },
      {
        title: "Le Péloponnèse",
        text: "Nauplie, la plus jolie ville de Grèce continentale, le théâtre d’Épidaure, Mycènes et Olympie : un road trip entre histoire et villages de bord de mer.",
      },
      {
        title: "Les Météores",
        text: "Des monastères perchés au sommet de pitons rocheux, au centre du pays : l’un des paysages les plus saisissants d’Europe.",
      },
    ],
    bestSeason:
      "Mai, juin et septembre : chaleur supportable et moins de monde, avec une mer encore fraîche en mai et agréable dès juin. Juillet et août sont très chauds et très fréquentés, avec le meltem qui souffle fort sur les Cyclades. De novembre à mars, beaucoup d’hôtels insulaires ferment et les liaisons en ferry sont nettement réduites.",
    idealDuration: "10 à 15 jours",
    budgetFrom: 1500,
    faq: [
      {
        question: "Faut-il un passeport pour la Grèce ?",
        answer:
          "Non : la carte d’identité en cours de validité suffit pour les ressortissants français, la Grèce faisant partie de l’Union européenne et de l’espace Schengen.",
      },
      {
        question: "Combien d’îles visiter en une semaine ou deux ?",
        answer:
          "Comptez deux îles pour une semaine et trois au maximum pour deux semaines, en restant dans le même archipel pour limiter les heures de ferry. Prévoir trois ou quatre nuits par île permet de vraiment en profiter.",
      },
      {
        question: "Quel budget pour un séjour en Grèce ?",
        answer:
          "À partir de 1 500 € par personne pour dix jours entre Athènes et deux îles des Cyclades (vols, ferries, hôtels de charme), selon saison et prestations. Juillet et août coûtent nettement plus cher.",
      },
    ],
  },
};

/** Every destination landing page, keyed by slug (coups de cœur + autres). */
export const destinationContent: Record<string, DestinationContent> = {
  ...coupsDeCoeurContent,
  ...autresDestinationsContent,
};

export function getDestinationContent(
  slug: string,
): DestinationContent | undefined {
  return Object.hasOwn(destinationContent, slug)
    ? destinationContent[slug]
    : undefined;
}
