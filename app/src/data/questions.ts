import type { Question } from "@/types";

export const questions: Question[] = [
  // ============================================================
  // THEME 1: intro-rse (14 questions)
  // ============================================================
  {
    id: "intro-rse-01",
    theme: "intro-rse",
    question:
      "Selon l'OIT, le dialogue social inclut tous les types suivants SAUF :",
    options: [
      "Négociation entre gouvernement et représentants des travailleurs",
      "Consultation entre employeurs et travailleurs",
      "Échange d'informations sur les politiques économiques et sociales",
      "Arbitrage judiciaire entre employeurs et salariés",
    ],
    correctIndex: 3,
    explanation:
      "L'OIT définit le dialogue social comme la négociation, consultation ou échange d'informations, mais pas l'arbitrage judiciaire.",
  },
  {
    id: "intro-rse-02",
    theme: "intro-rse",
    question:
      "Quelle organisation a formulé la définition de référence du dialogue social ?",
    options: [
      "La Commission Européenne",
      "L'Organisation Internationale du Travail (OIT)",
      "Le Bureau International du Travail (BIT)",
      "L'Organisation de Coopération et de Développement Économiques (OCDE)",
    ],
    correctIndex: 1,
    explanation:
      "C'est l'OIT qui a formulé la définition de référence du dialogue social comme incluant négociation, consultation et échange d'informations.",
  },
  {
    id: "intro-rse-03",
    theme: "intro-rse",
    question:
      "Selon Milton Friedman (1970), quel est l'objectif principal d'une entreprise ?",
    options: [
      "Satisfaire les besoins de toutes les parties prenantes",
      "Contribuer au bien-être de la société",
      "Générer du profit pour les actionnaires",
      "Respecter l'environnement et les normes sociales",
    ],
    correctIndex: 2,
    explanation:
      "Milton Friedman (1970) considère que l'objectif de l'entreprise est de générer du profit pour ses actionnaires (shareholders).",
  },
  {
    id: "intro-rse-04",
    theme: "intro-rse",
    question:
      "Qui a développé la théorie des parties prenantes (stakeholders) en 1984 ?",
    options: ["Milton Friedman", "R. Edward Freeman", "Peter Drucker", "Adam Smith"],
    correctIndex: 1,
    explanation:
      "R. Edward Freeman (1984) a développé la théorie des parties prenantes, selon laquelle l'entreprise doit répondre aux besoins de toutes les personnes affectées par ses décisions.",
  },
  {
    id: "intro-rse-05",
    theme: "intro-rse",
    question: "Que signifie RSE ?",
    options: [
      "Responsabilité Sociale des Entreprises",
      "Régulation Sociale et Économique",
      "Représentation Syndicale en Entreprise",
      "Réglementation sur la Sécurité des Employés",
    ],
    correctIndex: 0,
    explanation:
      "RSE signifie Responsabilité Sociale des Entreprises, définie par la Commission Européenne.",
  },
  {
    id: "intro-rse-06",
    theme: "intro-rse",
    question:
      "Selon la Commission Européenne, la RSE est l'intégration volontaire par les entreprises de préoccupations :",
    options: [
      "Financières et fiscales",
      "Sociales et environnementales",
      "Politiques et juridiques",
      "Technologiques et numériques",
    ],
    correctIndex: 1,
    explanation:
      "La RSE selon la Commission Européenne est l'intégration volontaire de préoccupations sociales et environnementales dans les activités commerciales.",
  },
  {
    id: "intro-rse-07",
    theme: "intro-rse",
    question:
      "Dans la définition de l'OIT, quels sont les trois acteurs du dialogue social ?",
    options: [
      "Employeurs, salariés et organisations syndicales représentatives",
      "Gouvernement, représentants des employeurs, représentants des travailleurs",
      "État, entreprises privées et publiques, consommateurs finaux",
      "Parlement, patronat et organisations de magistrats professionnels",
    ],
    correctIndex: 1,
    explanation:
      "L'OIT identifie trois acteurs : le gouvernement, les représentants des employeurs et les représentants des travailleurs.",
  },
  {
    id: "intro-rse-08",
    theme: "intro-rse",
    question: "Le dialogue social est caractérisé comme étant :",
    options: [
      "Universel, intemporel et indépendant de tout contexte géographique",
      "Récent, progressif, situé politiquement, économiquement et culturellement",
      "Exclusivement européen, post-industriel et limité au secteur privé",
      "Ancien, stable et appliqué de manière uniforme dans tous les pays du monde",
    ],
    correctIndex: 1,
    explanation:
      "Le dialogue social est récent, progressif, et politiquement/économiquement/culturellement situé.",
  },
  {
    id: "intro-rse-09",
    theme: "intro-rse",
    question:
      "Dans la théorie de Freeman, les stakeholders (parties prenantes) désignent :",
    options: [
      "Uniquement les actionnaires de l'entreprise",
      "Les dirigeants et cadres de l'entreprise",
      "Toutes les personnes affectées par les décisions de l'entreprise",
      "Les clients et fournisseurs exclusivement",
    ],
    correctIndex: 2,
    explanation:
      "Pour Freeman, les stakeholders sont toutes les personnes affectées par les décisions de l'entreprise, pas seulement les actionnaires.",
  },
  {
    id: "intro-rse-10",
    theme: "intro-rse",
    question: "Le dialogue social concerne :",
    options: [
      "Uniquement les salariés syndiqués",
      "Uniquement les grandes entreprises",
      "Tous les citoyens",
      "Uniquement le secteur privé",
    ],
    correctIndex: 2,
    explanation:
      "Le dialogue social concerne tous les citoyens, pas seulement les salariés ou les syndiqués.",
  },
  {
    id: "intro-rse-11",
    theme: "intro-rse",
    question:
      "Quelle est la principale opposition entre la vision de Friedman et celle de Freeman ?",
    options: [
      "Friedman est pour l'intervention active de l'État dans l'économie, Freeman y est opposé",
      "Friedman privilégie les actionnaires, Freeman intègre toutes les parties prenantes",
      "Friedman défend une approche socialiste de l'entreprise, Freeman est un libéral classique",
      "Friedman se concentre sur les enjeux environnementaux, Freeman sur la maximisation des profits",
    ],
    correctIndex: 1,
    explanation:
      "Friedman privilégie la création de profit pour les actionnaires (shareholders), tandis que Freeman élargit aux parties prenantes (stakeholders).",
  },
  {
    id: "intro-rse-12",
    theme: "intro-rse",
    question:
      "Le dialogue social selon l'OIT porte sur des questions de politique :",
    options: [
      "Exclusivement économique",
      "Exclusivement sociale",
      "Économique et sociale d'intérêt commun",
      "Fiscale et budgétaire",
    ],
    correctIndex: 2,
    explanation:
      "Le dialogue social porte sur des questions de politique économique et sociale d'intérêt commun.",
  },
  {
    id: "intro-rse-13",
    theme: "intro-rse",
    question: "La RSE est une démarche :",
    options: [
      "Obligatoire pour toutes les entreprises",
      "Volontaire selon la Commission Européenne",
      "Imposée par l'OIT",
      "Réservée aux entreprises cotées en bourse",
    ],
    correctIndex: 1,
    explanation:
      "La Commission Européenne définit la RSE comme une intégration volontaire par les entreprises.",
  },
  {
    id: "intro-rse-14",
    theme: "intro-rse",
    question:
      "En quelle année Milton Friedman a-t-il publié sa vision de l'entreprise centrée sur le profit ?",
    options: ["1960", "1970", "1984", "1990"],
    correctIndex: 1,
    explanation:
      "C'est en 1970 que Milton Friedman a affirmé que l'objectif de l'entreprise est de générer du profit pour les actionnaires.",
  },

  // ============================================================
  // THEME 2: chronologie-1791-1936 (15 questions)
  // ============================================================
  {
    id: "chrono1-01",
    theme: "chronologie-1791-1936",
    question: "Que prévoit la loi Le Chapelier de 1791 ?",
    options: [
      "L'autorisation des syndicats ouvriers",
      "L'interdiction de tout groupement professionnel, coalition et grève",
      "La création des conseils de prud'hommes",
      "La limitation du temps de travail à 10 heures",
    ],
    correctIndex: 1,
    explanation:
      "La loi Le Chapelier (1791) interdit tout groupement professionnel, toute coalition et toute grève.",
  },
  {
    id: "chrono1-02",
    theme: "chronologie-1791-1936",
    question: "Les décrets d'Allarde de 1791 établissent :",
    options: [
      "Le droit de grève pour les ouvriers et les artisans",
      "La suppression des corporations et la liberté du travail",
      "Le repos hebdomadaire obligatoire pour tous les travailleurs",
      "L'assurance chômage financée par l'État et les employeurs",
    ],
    correctIndex: 1,
    explanation:
      "Les décrets d'Allarde (1791) suppriment les corporations et établissent la liberté du travail.",
  },
  {
    id: "chrono1-03",
    theme: "chronologie-1791-1936",
    question:
      "En quelle année les conseils de prud'hommes sont-ils créés et dans quelle ville ?",
    options: [
      "1791 à Paris",
      "1806 à Lyon",
      "1831 à Marseille",
      "1864 à Bordeaux",
    ],
    correctIndex: 1,
    explanation:
      "Les conseils de prud'hommes sont créés en 1806 à Lyon. Les ouvriers n'y sont pas admis initialement.",
  },
  {
    id: "chrono1-04",
    theme: "chronologie-1791-1936",
    question: "La révolte des Canuts (1831) se déroule à :",
    options: ["Paris", "Marseille", "Lyon", "Lille"],
    correctIndex: 2,
    explanation:
      "La révolte des Canuts (1831) est la première grande insurrection sociale de l'ère industrielle, à Lyon.",
  },
  {
    id: "chrono1-05",
    theme: "chronologie-1791-1936",
    question:
      "Le rapport Villermé (1841) aboutit à une loi interdisant le travail des enfants de moins de :",
    options: ["6 ans", "8 ans", "10 ans", "12 ans"],
    correctIndex: 1,
    explanation:
      "Le rapport Villermé mène à une loi interdisant le travail des enfants de moins de 8 ans (dans les entreprises de plus de 20 salariés).",
  },
  {
    id: "chrono1-06",
    theme: "chronologie-1791-1936",
    question:
      "Quelle loi de 1864 abolit la loi Le Chapelier et dépénalise la grève ?",
    options: [
      "Loi Waldeck-Rousseau",
      "Loi Ollivier",
      "Loi Millerand",
      "Loi Jules Ferry",
    ],
    correctIndex: 1,
    explanation:
      "La loi Ollivier (1864) abolit la loi Le Chapelier et dépénalise la grève.",
  },
  {
    id: "chrono1-07",
    theme: "chronologie-1791-1936",
    question: "La loi Waldeck-Rousseau de 1884 autorise :",
    options: [
      "Le droit de grève dans les entreprises industrielles et commerciales",
      "Les syndicats pour les salariés et employeurs du secteur privé",
      "Le repos hebdomadaire obligatoire dans toutes les professions",
      "La création de la Sécurité sociale et des caisses de retraite",
    ],
    correctIndex: 1,
    explanation:
      "La loi Waldeck-Rousseau (1884) autorise les syndicats pour les salariés et employeurs du secteur privé.",
  },
  {
    id: "chrono1-08",
    theme: "chronologie-1791-1936",
    question: "En quelle année la CGT tient-elle son congrès fondateur ?",
    options: ["1884", "1890", "1895", "1906"],
    correctIndex: 2,
    explanation:
      "Le congrès fondateur de la CGT a lieu en 1895.",
  },
  {
    id: "chrono1-09",
    theme: "chronologie-1791-1936",
    question:
      "La Charte d'Amiens (1906) proclame le principe de :",
    options: [
      "Solidarité entre syndicats et partis politiques",
      "Indépendance des syndicats vis-à-vis des partis politiques",
      "Fusion des syndicats en une seule organisation",
      "Soumission des syndicats au gouvernement",
    ],
    correctIndex: 1,
    explanation:
      "La Charte d'Amiens (1906) affirme l'indépendance syndicale vis-à-vis des partis politiques.",
  },
  {
    id: "chrono1-10",
    theme: "chronologie-1791-1936",
    question: "Le livret ouvrier, créé en 1803, est supprimé en :",
    options: ["1864", "1884", "1890", "1906"],
    correctIndex: 2,
    explanation:
      "Le livret ouvrier est supprimé en 1890, la même année que le premier 1er Mai international.",
  },
  {
    id: "chrono1-11",
    theme: "chronologie-1791-1936",
    question: "Le Code du travail est institué en :",
    options: ["1898", "1906", "1910", "1919"],
    correctIndex: 2,
    explanation:
      "Le Code du travail est institué en 1910.",
  },
  {
    id: "chrono1-12",
    theme: "chronologie-1791-1936",
    question:
      "La CFTC est créée en 1919. Quel est son positionnement initial ?",
    options: [
      "Syndicat révolutionnaire prônant la lutte des classes",
      "Syndicat chrétien rejetant la lutte des classes",
      "Syndicat patronal",
      "Syndicat exclusivement réservé aux cadres",
    ],
    correctIndex: 1,
    explanation:
      "La CFTC (1919) est un syndicat de travailleurs chrétiens qui rejette la lutte des classes.",
  },
  {
    id: "chrono1-13",
    theme: "chronologie-1791-1936",
    question: "Les accords de Matignon (1936) instaurent notamment :",
    options: [
      "Le droit de grève constitutionnel et la création de la Sécurité sociale",
      "Les congés payés, la semaine de 40h et les délégués du personnel",
      "Le SMIC, la retraite complémentaire et les allocations familiales",
      "L'assurance chômage obligatoire et la médecine du travail en entreprise",
    ],
    correctIndex: 1,
    explanation:
      "Les accords de Matignon (1936) instaurent les congés payés, la semaine de 40h, les conventions collectives généralisées et les délégués du personnel.",
  },
  {
    id: "chrono1-14",
    theme: "chronologie-1791-1936",
    question:
      "La grève de Carmaux (1892) est associée à quelle figure politique ?",
    options: ["Clemenceau", "Jaurès", "Waldeck-Rousseau", "Millerand"],
    correctIndex: 1,
    explanation:
      "La grève de Carmaux (1892) est un épisode fondateur de la conscience collective ouvrière et marque la naissance de Jaurès comme figure du mouvement ouvrier.",
  },
  {
    id: "chrono1-15",
    theme: "chronologie-1791-1936",
    question:
      "Quel principe trouve son origine dans la loi du 24 juin 1936 sur les conventions collectives ?",
    options: [
      "Le principe de hiérarchie des normes",
      "Le principe de faveur",
      "Le principe d'égalité de traitement",
      "Le principe de non-discrimination",
    ],
    correctIndex: 1,
    explanation:
      "La loi du 24 juin 1936 transforme la convention collective en « loi professionnelle » avec une procédure d'extension, et est à l'origine du principe de faveur.",
  },

  // ============================================================
  // THEME 3: chronologie-1936-2017 (15 questions)
  // ============================================================
  {
    id: "chrono2-01",
    theme: "chronologie-1936-2017",
    question: "Sous le régime de Vichy (1940-1944), que se passe-t-il pour les syndicats ?",
    options: [
      "Ils sont renforcés et financés par l'État",
      "Ils sont dissous, les grèves sont interdites",
      "Ils fusionnent en un syndicat unique d'État",
      "Ils sont autorisés mais placés sous contrôle militaire",
    ],
    correctIndex: 1,
    explanation:
      "Vichy dissout les syndicats et organisations patronales, et interdit les grèves.",
  },
  {
    id: "chrono2-02",
    theme: "chronologie-1936-2017",
    question:
      "Les comités d'entreprise sont créés en 1945 pour les entreprises de plus de :",
    options: [
      "20 salariés dans tous les secteurs d'activité",
      "50 salariés dans le secteur industriel uniquement",
      "100 salariés (abaissé à 50 en 1946)",
      "200 salariés dans les entreprises publiques et privées",
    ],
    correctIndex: 2,
    explanation:
      "Les comités d'entreprise sont créés en 1945 dans les entreprises de plus de 100 salariés, seuil abaissé à 50 en 1946.",
  },
  {
    id: "chrono2-03",
    theme: "chronologie-1936-2017",
    question: "La CGT-FO est créée en 1948 à la suite de :",
    options: [
      "La fusion de la CGT et de la CFTC",
      "Une scission au sein de la CGT",
      "Une décision gouvernementale",
      "La dissolution de la CFDT",
    ],
    correctIndex: 1,
    explanation:
      "La CGT-FO (Force Ouvrière) naît en 1948 d'une scission au sein de la CGT.",
  },
  {
    id: "chrono2-04",
    theme: "chronologie-1936-2017",
    question: "En 1964, la CFTC devient :",
    options: [
      "La CGT-FO après un rapprochement avec les courants réformistes",
      "La CFE-CGC pour représenter les cadres et ingénieurs",
      "La CFDT (une minorité conserve le nom CFTC)",
      "Le MEDEF en fusionnant avec les organisations patronales",
    ],
    correctIndex: 2,
    explanation:
      "En 1964, la CFTC se déconfessionnalise et devient la CFDT. Une minorité conserve le nom CFTC.",
  },
  {
    id: "chrono2-05",
    theme: "chronologie-1936-2017",
    question:
      "La loi de 1968 sur les sections syndicales permet aux syndicats de :",
    options: [
      "Négocier directement avec le gouvernement sur les conditions de travail",
      "Créer des sections syndicales et désigner des délégués syndicaux dans l'entreprise",
      "Organiser des référendums d'entreprise sur les questions salariales",
      "Siéger de droit au conseil d'administration de toutes les entreprises",
    ],
    correctIndex: 1,
    explanation:
      "La loi de 1968 permet aux syndicats de créer des sections syndicales et de désigner des délégués syndicaux dans l'entreprise.",
  },
  {
    id: "chrono2-06",
    theme: "chronologie-1936-2017",
    question: "Les lois Auroux de 1982 portent sur :",
    options: [
      "La création de la Sécurité sociale et de l'assurance chômage pour tous les salariés",
      "Les libertés des travailleurs, les organisations représentatives, la négociation collective et le CHSCT",
      "La réduction du temps de travail à 35 heures dans le secteur privé et public",
      "La réforme des retraites et la mise en place du système par répartition",
    ],
    correctIndex: 1,
    explanation:
      "Les lois Auroux (1982) portent sur les libertés des travailleurs, le développement des organisations représentatives, la négociation collective et le CHSCT.",
  },
  {
    id: "chrono2-07",
    theme: "chronologie-1936-2017",
    question: "Le CNPF devient le MEDEF en quelle année ?",
    options: ["1995", "1998", "2000", "2003"],
    correctIndex: 1,
    explanation:
      "Le CNPF (Conseil National du Patronat Français) devient le MEDEF en 1998.",
  },
  {
    id: "chrono2-08",
    theme: "chronologie-1936-2017",
    question: "La loi sur les 35 heures (loi Aubry) date de :",
    options: ["1995", "1998", "2000", "2003"],
    correctIndex: 1,
    explanation:
      "La première loi sur les 35 heures (loi Aubry) date de 1998. La loi Aubry 2 (réduction effective) date de 2000.",
  },
  {
    id: "chrono2-09",
    theme: "chronologie-1936-2017",
    question:
      "Les ordonnances Macron de 2017 créent le CSE en fusionnant :",
    options: [
      "CE + CHSCT uniquement",
      "DP + CE + CHSCT",
      "DP + CE + syndicats",
      "CHSCT + inspection du travail",
    ],
    correctIndex: 1,
    explanation:
      "Le CSE (Comité Social et Économique) fusionne les délégués du personnel (DP), le comité d'entreprise (CE) et le CHSCT.",
  },
  {
    id: "chrono2-10",
    theme: "chronologie-1936-2017",
    question:
      "La loi de 2004 sur la formation tout au long de la vie permet :",
    options: [
      "La suppression progressive des conventions collectives de branche",
      "À l'accord d'entreprise de déroger à l'accord de branche",
      "La création du SMIC et son indexation sur l'inflation",
      "L'interdiction du travail de nuit pour les salariés de moins de 18 ans",
    ],
    correctIndex: 1,
    explanation:
      "La loi de 2004 clarifie les responsabilités État/partenaires sociaux et permet à l'accord d'entreprise de déroger à l'accord de branche.",
  },
  {
    id: "chrono2-11",
    theme: "chronologie-1936-2017",
    question:
      "Le préambule de la Constitution de 1946 reconnaît :",
    options: [
      "Le droit de propriété comme droit absolu et inaliénable pour tous les citoyens français",
      "Le droit à l'action syndicale et la participation des travailleurs à la détermination collective des conditions de travail",
      "L'interdiction formelle des syndicats dans la fonction publique et les administrations",
      "Le principe de hiérarchie des normes sociales et du droit du travail en France",
    ],
    correctIndex: 1,
    explanation:
      "Le préambule de la Constitution de 1946 reconnaît le droit à l'action syndicale et la participation des travailleurs à la détermination collective des conditions de travail.",
  },
  {
    id: "chrono2-12",
    theme: "chronologie-1936-2017",
    question:
      "La loi de 2005 sur la cohésion sociale impose l'obligation de GPEC aux entreprises de plus de :",
    options: [
      "50 salariés",
      "100 salariés",
      "300 salariés",
      "500 salariés",
    ],
    correctIndex: 2,
    explanation:
      "La loi sur la cohésion sociale (2005) impose l'obligation de GPEC (Gestion Prévisionnelle des Emplois et Compétences) aux entreprises de plus de 300 salariés.",
  },
  {
    id: "chrono2-13",
    theme: "chronologie-1936-2017",
    question:
      "En 2008, la mesure de la représentativité syndicale est modifiée pour se fonder principalement sur :",
    options: [
      "Le nombre d'adhérents déclarés et cotisants au niveau national",
      "L'ancienneté du syndicat et son implantation historique",
      "Les résultats aux élections professionnelles (audience)",
      "L'avis du ministère du Travail après consultation des partenaires sociaux",
    ],
    correctIndex: 2,
    explanation:
      "La réforme de 2008 fonde la représentativité syndicale sur les résultats électoraux (audience) plutôt que sur des critères historiques.",
  },
  {
    id: "chrono2-14",
    theme: "chronologie-1936-2017",
    question:
      "L'assurance chômage est créée en France en :",
    options: ["1945", "1950", "1958", "1964"],
    correctIndex: 2,
    explanation:
      "L'assurance chômage est créée en 1958 en France.",
  },
  {
    id: "chrono2-15",
    theme: "chronologie-1936-2017",
    question:
      "La CGC (Confédération Générale des Cadres) est créée en :",
    options: ["1936", "1944", "1948", "1958"],
    correctIndex: 1,
    explanation:
      "La CGC est créée en 1944 et reconnue représentative en 1946 après une grève.",
  },

  // ============================================================
  // THEME 4: syndicats-representativite (14 questions)
  // ============================================================
  {
    id: "synd-01",
    theme: "syndicats-representativite",
    question: "Quel est le plus ancien syndicat français encore existant ?",
    options: ["CFDT", "CGT", "CGT-FO", "CFTC"],
    correctIndex: 1,
    explanation:
      "La CGT, fondée en 1895, est le plus ancien syndicat français encore existant.",
  },
  {
    id: "synd-02",
    theme: "syndicats-representativite",
    question:
      "Combien de syndicats sont reconnus représentatifs dans le secteur privé ?",
    options: ["3", "4", "5", "7"],
    correctIndex: 2,
    explanation:
      "Il y a 5 syndicats représentatifs dans le secteur privé : CGT, CFDT, CGT-FO, CFTC, CFE-CGC.",
  },
  {
    id: "synd-03",
    theme: "syndicats-representativite",
    question: "Le MEDEF est l'héritier de quelle organisation patronale ?",
    options: [
      "CPME",
      "CGPF (1919) puis CNPF (1946)",
      "U2P",
      "Confédération du Commerce",
    ],
    correctIndex: 1,
    explanation:
      "Le MEDEF (1998) est l'héritier du CGPF (1919) devenu CNPF (1946).",
  },
  {
    id: "synd-04",
    theme: "syndicats-representativite",
    question:
      "La circulaire Parodi (1945) définit les critères de représentativité syndicale. Lequel de ces critères en fait partie ?",
    options: [
      "Le chiffre d'affaires annuel du syndicat et ses ressources financières",
      "L'attitude patriotique pendant l'Occupation",
      "Le nombre de permanents employés à temps plein par le syndicat",
      "L'implantation internationale et les affiliations européennes",
    ],
    correctIndex: 1,
    explanation:
      "Parmi les critères Parodi : ancienneté, effectifs, cotisations, indépendance, attitude patriotique pendant l'Occupation, loyauté dans l'application de la législation sociale.",
  },
  {
    id: "synd-05",
    theme: "syndicats-representativite",
    question: "Quel est le taux de syndicalisation en France en 2019 ?",
    options: ["5,2%", "10,3%", "16%", "25%"],
    correctIndex: 1,
    explanation:
      "Le taux de syndicalisation en France est de 10,3% en 2019 (contre 16% en 1980).",
  },
  {
    id: "synd-06",
    theme: "syndicats-representativite",
    question:
      "Malgré un faible taux de syndicalisation, quel est le taux de couverture conventionnelle en France ?",
    options: ["50%", "75%", "90%", "97%"],
    correctIndex: 3,
    explanation:
      "La France a un taux de couverture conventionnelle de 97% grâce à l'effet erga omnes (extension et élargissement des accords).",
  },
  {
    id: "chrono2-synd-07",
    theme: "syndicats-representativite",
    question: "L'effet « erga omnes » signifie que :",
    options: [
      "Les accords ne s'appliquent qu'aux syndiqués",
      "Les accords s'appliquent à tous les salariés du champ couvert, syndiqués ou non",
      "Les syndicats doivent obtenir l'unanimité pour signer un accord",
      "L'employeur peut refuser d'appliquer un accord de branche",
    ],
    correctIndex: 1,
    explanation:
      "L'effet erga omnes permet d'étendre les accords à tous les salariés du champ couvert, qu'ils soient syndiqués ou non.",
  },
  {
    id: "synd-08",
    theme: "syndicats-representativite",
    question:
      "Quelle part du financement des syndicats provient de fonds publics ?",
    options: ["Un quart (25%)", "La moitié (50%)", "Les trois quarts (75%)", "La totalité (100%)"],
    correctIndex: 2,
    explanation:
      "Environ trois quarts (3/4) du financement des syndicats provient de fonds publics.",
  },
  {
    id: "synd-09",
    theme: "syndicats-representativite",
    question: "La CFE-CGC est un syndicat représentant principalement :",
    options: [
      "Les ouvriers de l'industrie",
      "Les travailleurs chrétiens",
      "Les cadres et ingénieurs",
      "Les fonctionnaires",
    ],
    correctIndex: 2,
    explanation:
      "La CFE-CGC (créée en 1944 sous le nom CGC) représente principalement les cadres et ingénieurs.",
  },
  {
    id: "synd-10",
    theme: "syndicats-representativite",
    question:
      "Depuis la réforme de 2008, la représentativité syndicale se mesure principalement par :",
    options: [
      "L'ancienneté du syndicat",
      "Le nombre de cotisants",
      "Les résultats aux élections professionnelles",
      "L'avis du préfet",
    ],
    correctIndex: 2,
    explanation:
      "Depuis 2008, la représentativité est mesurée par l'audience, c'est-à-dire les résultats aux élections professionnelles.",
  },
  {
    id: "synd-11",
    theme: "syndicats-representativite",
    question:
      "Le syndicalisme français est en difficulté depuis les années 1990 à cause de :",
    options: [
      "L'interdiction progressive des syndicats dans les PME de moins de 50 salariés",
      "Le chômage, la flexibilisation, les petites entreprises, le vieillissement, le manque d'expertise",
      "La fusion forcée des syndicats par l'État dans un objectif de simplification",
      "L'augmentation massive du nombre de syndiqués rendant la gestion ingérable",
    ],
    correctIndex: 1,
    explanation:
      "Le chômage, la flexibilisation, les petites entreprises, le vieillissement et le manque d'expertise expliquent les difficultés syndicales depuis les années 1990.",
  },
  {
    id: "synd-12",
    theme: "syndicats-representativite",
    question:
      "Quelles sont les trois principales organisations patronales en France ?",
    options: [
      "CGT, CFDT, FO",
      "MEDEF, CPME, U2P",
      "MEDEF, CGT, CFTC",
      "CNPF, CGPF, CFE-CGC",
    ],
    correctIndex: 1,
    explanation:
      "Les trois principales organisations patronales sont le MEDEF, la CPME et l'U2P.",
  },
  {
    id: "synd-13",
    theme: "syndicats-representativite",
    question:
      "En 1966, un décret accorde la représentativité nationale à combien de syndicats ?",
    options: ["3", "4", "5", "6"],
    correctIndex: 2,
    explanation:
      "Le décret de 1966 accorde la représentativité nationale à 5 syndicats : CFDT, CGT, CGT-FO, CFTC, CGC.",
  },
  {
    id: "synd-14",
    theme: "syndicats-representativite",
    question:
      "Quel était le taux de syndicalisation en France en 1980 ?",
    options: ["10,3%", "16%", "22%", "30%"],
    correctIndex: 1,
    explanation:
      "Le taux de syndicalisation en France était de 16% en 1980, tombé à 10,3% en 2019.",
  },

  // ============================================================
  // THEME 5: acteurs-dialogue-social (13 questions)
  // ============================================================
  {
    id: "acteurs-01",
    theme: "acteurs-dialogue-social",
    question:
      "Depuis quelle année les syndicats peuvent-ils créer des sections syndicales en entreprise ?",
    options: ["1936", "1945", "1968", "1982"],
    correctIndex: 2,
    explanation:
      "La loi de 1968 permet aux syndicats de créer des sections syndicales et de désigner des délégués syndicaux dans l'entreprise.",
  },
  {
    id: "acteurs-02",
    theme: "acteurs-dialogue-social",
    question:
      "Le RSS (Responsable de Section Syndicale) est désigné lorsque le syndicat :",
    options: [
      "Est représentatif dans l'entreprise",
      "N'est pas représentatif dans l'entreprise mais a au moins 2 adhérents (entreprise ≥50)",
      "A plus de 100 adhérents",
      "Est affilié à une confédération nationale",
    ],
    correctIndex: 1,
    explanation:
      "Le RSS est désigné quand le syndicat ne remplit pas les critères de représentativité dans l'entreprise ≥50 salariés mais a au moins 2 adhérents.",
  },
  {
    id: "acteurs-03",
    theme: "acteurs-dialogue-social",
    question:
      "Quelle est la principale différence entre le RSS et le délégué syndical (DS) ?",
    options: [
      "Le RSS dispose de plus d'heures de délégation que le délégué syndical",
      "Le RSS ne peut pas négocier d'accords collectifs et n'a pas d'heures de délégation",
      "Le DS ne peut pas formuler de revendications auprès de l'employeur",
      "Le RSS est élu par les salariés, alors que le DS est désigné par le syndicat",
    ],
    correctIndex: 1,
    explanation:
      "Le RSS a les mêmes prérogatives que le DS sauf qu'il ne peut pas négocier d'accords collectifs et ne dispose pas d'heures de délégation.",
  },
  {
    id: "acteurs-04",
    theme: "acteurs-dialogue-social",
    question: "Le délégué syndical (DS) est :",
    options: [
      "Élu directement par les salariés lors des élections professionnelles",
      "Désigné par un syndicat représentatif",
      "Nommé par l'employeur en concertation avec les salariés",
      "Choisi par l'inspection du travail après consultation des syndicats",
    ],
    correctIndex: 1,
    explanation:
      "Le délégué syndical est désigné par un syndicat représentatif dans l'entreprise.",
  },
  {
    id: "acteurs-05",
    theme: "acteurs-dialogue-social",
    question:
      "Les délégués du personnel, créés en 1936, ont été supprimés en :",
    options: ["1982", "2000", "2008", "2017"],
    correctIndex: 3,
    explanation:
      "Les délégués du personnel, créés sous le Front populaire en 1936, ont été supprimés en 2017 au profit du CSE.",
  },
  {
    id: "acteurs-06",
    theme: "acteurs-dialogue-social",
    question:
      "À partir de quel seuil d'effectif l'entreprise doit-elle mettre en place un CSE ?",
    options: [
      "1 salarié",
      "11 salariés",
      "20 salariés",
      "50 salariés",
    ],
    correctIndex: 1,
    explanation:
      "Le CSE est obligatoire à partir de 11 salariés, avec des attributions réduites en dessous de 50.",
  },
  {
    id: "acteurs-07",
    theme: "acteurs-dialogue-social",
    question:
      "Le seuil d'effectif doit être atteint pendant combien de mois consécutifs sur les 3 dernières années ?",
    options: [
      "6 mois",
      "12 mois",
      "18 mois",
      "24 mois",
    ],
    correctIndex: 1,
    explanation:
      "Le seuil d'effectif doit être atteint pendant 12 mois consécutifs au cours des 3 dernières années.",
  },
  {
    id: "acteurs-08",
    theme: "acteurs-dialogue-social",
    question:
      "Quels sont les trois seuils d'effectif qui déclenchent de nouvelles obligations pour l'employeur ?",
    options: [
      "10, 25, 100",
      "11, 20, 50",
      "15, 30, 75",
      "20, 50, 100",
    ],
    correctIndex: 1,
    explanation:
      "Les seuils de 11, 20 et 50 salariés déclenchent chacun de nouvelles obligations pour l'employeur.",
  },
  {
    id: "acteurs-09",
    theme: "acteurs-dialogue-social",
    question: "Le délégué syndical peut :",
    options: [
      "Licencier un salarié au nom du syndicat pour motif disciplinaire",
      "Formuler des revendications et négocier des accords collectifs",
      "Modifier unilatéralement le règlement intérieur de l'entreprise",
      "Imposer une grève obligatoire à l'ensemble des salariés de l'entreprise",
    ],
    correctIndex: 1,
    explanation:
      "Le délégué syndical peut formuler des revendications et négocier des accords collectifs. Il dispose d'heures de délégation.",
  },
  {
    id: "acteurs-10",
    theme: "acteurs-dialogue-social",
    question: "Le DS peut-il cumuler plusieurs mandats ?",
    options: [
      "Non, c'est interdit par le Code du travail",
      "Oui, il peut cumuler des mandats",
      "Seulement dans les entreprises de plus de 300 salariés",
      "Seulement avec l'accord de l'employeur",
    ],
    correctIndex: 1,
    explanation:
      "Le délégué syndical peut cumuler plusieurs mandats (DS, membre du CSE, etc.).",
  },
  {
    id: "acteurs-11",
    theme: "acteurs-dialogue-social",
    question:
      "Les heures de délégation du délégué syndical dépendent de :",
    options: [
      "Son ancienneté dans l'entreprise",
      "La taille de l'entreprise",
      "Le nombre de syndiqués",
      "La branche professionnelle",
    ],
    correctIndex: 1,
    explanation:
      "Le volume d'heures de délégation du délégué syndical dépend de la taille de l'entreprise.",
  },
  {
    id: "acteurs-12",
    theme: "acteurs-dialogue-social",
    question:
      "Albert Thomas, en 1917, instaure les délégués d'atelier dans :",
    options: [
      "Les mines de charbon",
      "Les usines de guerre",
      "Les chemins de fer",
      "Les ports maritimes",
    ],
    correctIndex: 1,
    explanation:
      "En 1917, Albert Thomas instaure les délégués d'atelier dans les usines de guerre.",
  },
  {
    id: "acteurs-13",
    theme: "acteurs-dialogue-social",
    question:
      "Le RSS dispose-t-il d'heures de délégation ?",
    options: [
      "Oui, autant que le DS",
      "Oui, mais la moitié de celles du DS",
      "Non, il n'a pas d'heures de délégation",
      "Oui, mais uniquement pour les réunions avec l'employeur",
    ],
    correctIndex: 2,
    explanation:
      "Le RSS ne dispose pas d'heures de délégation, contrairement au délégué syndical.",
  },

  // ============================================================
  // THEME 6: cse (14 questions)
  // ============================================================
  {
    id: "cse-01",
    theme: "cse",
    question:
      "Dans les entreprises de 50 salariés et plus, le CSE remplace quelles instances ?",
    options: [
      "Uniquement le CE",
      "DP + CE + CHSCT",
      "DP + CE uniquement",
      "CHSCT + inspection du travail",
    ],
    correctIndex: 1,
    explanation:
      "Dans les entreprises ≥50 salariés, le CSE remplace les délégués du personnel (DP), le comité d'entreprise (CE) et le CHSCT.",
  },
  {
    id: "cse-02",
    theme: "cse",
    question:
      "La CSSCT (Commission Santé, Sécurité et Conditions de Travail) est obligatoire dans les entreprises de plus de :",
    options: [
      "50 salariés dans tous les secteurs d'activité confondus",
      "100 salariés dans le secteur industriel et commercial",
      "300 salariés et les entreprises à risque (Seveso, nucléaire)",
      "500 salariés dans les groupes et entreprises multi-sites",
    ],
    correctIndex: 2,
    explanation:
      "La CSSCT est obligatoire dans les entreprises de plus de 300 salariés et dans les entreprises « à risque » (Seveso, nucléaire).",
  },
  {
    id: "cse-03",
    theme: "cse",
    question: "Le CSE doit recevoir de l'employeur :",
    options: [
      "Un rapport annuel sur les bénéfices",
      "La BDES (Base de Données Économiques et Sociales)",
      "Le bilan comptable certifié",
      "La liste nominative des actionnaires",
    ],
    correctIndex: 1,
    explanation:
      "L'employeur doit mettre à disposition du CSE la BDES (Base de Données Économiques et Sociales).",
  },
  {
    id: "cse-04",
    theme: "cse",
    question:
      "Quelle est la fréquence minimale des réunions du CSE dans les entreprises de 300 salariés et plus ?",
    options: [
      "Trimestrielle",
      "Bimestrielle",
      "Mensuelle",
      "Semestrielle",
    ],
    correctIndex: 2,
    explanation:
      "Le CSE se réunit au moins une fois par mois dans les entreprises de 300 salariés et plus, et tous les deux mois en dessous.",
  },
  {
    id: "cse-05",
    theme: "cse",
    question:
      "Le budget de fonctionnement du CSE dans les entreprises de 50 à 2000 salariés est de :",
    options: [
      "0,10% de la masse salariale brute",
      "0,20% de la masse salariale brute",
      "0,22% de la masse salariale brute",
      "0,50% de la masse salariale brute",
    ],
    correctIndex: 1,
    explanation:
      "Le budget de fonctionnement est de 0,20% de la masse salariale brute pour les entreprises de 50 à 2000 salariés, et 0,22% au-delà.",
  },
  {
    id: "cse-06",
    theme: "cse",
    question:
      "Les entreprises de 1 à 49 salariés disposent-elles d'un budget de fonctionnement CSE ?",
    options: [
      "Oui, de 0,10%",
      "Oui, de 0,20%",
      "Non, pas de budget de fonctionnement",
      "Oui, mais uniquement sur décision de l'employeur",
    ],
    correctIndex: 2,
    explanation:
      "Les entreprises de 1 à 49 salariés n'ont pas de budget de fonctionnement CSE.",
  },
  {
    id: "cse-07",
    theme: "cse",
    question: "Les membres du CSE sont élus pour une durée de :",
    options: ["2 ans", "3 ans", "4 ans", "5 ans"],
    correctIndex: 2,
    explanation:
      "Les membres du CSE sont élus pour un mandat de 4 ans.",
  },
  {
    id: "cse-08",
    theme: "cse",
    question: "Le CSE doit être consulté sur :",
    options: [
      "La nomination du directeur général",
      "Les orientations stratégiques de l'entreprise uniquement",
      "Les modifications de l'effectif, les conditions de travail, la formation, les nouvelles technologies, les restructurations",
      "Uniquement les licenciements économiques",
    ],
    correctIndex: 2,
    explanation:
      "Le CSE doit être consulté sur les modifications d'effectifs, conditions de travail, formation, restructurations juridiques/économiques, nouvelles technologies, emploi des handicapés.",
  },
  {
    id: "cse-09",
    theme: "cse",
    question: "Le CSE élit en son sein :",
    options: [
      "Un président et un vice-président",
      "Un trésorier et un secrétaire",
      "Un directeur et un adjoint",
      "Un porte-parole et un assesseur",
    ],
    correctIndex: 1,
    explanation:
      "Les membres du CSE élisent parmi eux un trésorier et un secrétaire.",
  },
  {
    id: "cse-10",
    theme: "cse",
    question:
      "Combien de réunions par an doivent porter sur la santé et la sécurité au travail ?",
    options: ["2", "4", "6", "12"],
    correctIndex: 1,
    explanation:
      "Au moins 4 réunions par an du CSE doivent porter sur les questions de santé, sécurité et conditions de travail.",
  },
  {
    id: "cse-11",
    theme: "cse",
    question:
      "Dans les entreprises de moins de 50 salariés sans délégué syndical, l'employeur peut négocier avec :",
    options: [
      "Uniquement l'inspection du travail",
      "Un élu non mandaté du CSE",
      "Directement les salariés par référendum",
      "Le préfet",
    ],
    correctIndex: 1,
    explanation:
      "Dans les entreprises <50 sans DS, l'employeur peut négocier avec un élu non mandaté du CSE.",
  },
  {
    id: "cse-12",
    theme: "cse",
    question:
      "Le budget de fonctionnement du CSE dans les entreprises de plus de 2000 salariés est de :",
    options: [
      "0,15% de la masse salariale brute",
      "0,20% de la masse salariale brute",
      "0,22% de la masse salariale brute",
      "0,30% de la masse salariale brute",
    ],
    correctIndex: 2,
    explanation:
      "Le budget de fonctionnement est de 0,22% de la masse salariale brute pour les entreprises de plus de 2000 salariés.",
  },
  {
    id: "cse-13",
    theme: "cse",
    question: "Le CSE peut :",
    options: [
      "Licencier directement un salarié pour faute grave ou insuffisance professionnelle",
      "Mener des inspections, enquêter sur les accidents, envoyer des représentants au conseil d'administration",
      "Modifier unilatéralement le règlement intérieur sans l'accord préalable de l'employeur",
      "Décider seul de la fermeture définitive d'un site de production ou d'exploitation",
    ],
    correctIndex: 1,
    explanation:
      "Le CSE peut mener des inspections, enquêter sur les accidents du travail et envoyer des représentants au conseil d'administration.",
  },
  {
    id: "cse-14",
    theme: "cse",
    question:
      "Un référendum peut être organisé pour valider un accord signé par des syndicats représentant plus de :",
    options: ["10%", "20%", "30%", "50%"],
    correctIndex: 2,
    explanation:
      "Un référendum peut valider un accord signé par des syndicats représentant plus de 30% des suffrages aux élections professionnelles.",
  },

  // ============================================================
  // THEME 7: hierarchie-normes (13 questions)
  // ============================================================
  {
    id: "hier-01",
    theme: "hierarchie-normes",
    question: "Le principe de faveur signifie que :",
    options: [
      "L'employeur peut toujours choisir la norme qui l'avantage",
      "Une norme inférieure peut se substituer à une norme supérieure si elle est plus favorable au salarié",
      "Le salarié peut choisir librement la convention collective qui s'applique",
      "Le juge applique toujours la norme la plus récente",
    ],
    correctIndex: 1,
    explanation:
      "Le principe de faveur (1936) permet à une norme inférieure de se substituer à une norme supérieure si elle est plus favorable au salarié.",
  },
  {
    id: "hier-02",
    theme: "hierarchie-normes",
    question:
      "Depuis les ordonnances de 2017, combien de domaines restent réservés à l'accord de branche (primauté sur l'accord d'entreprise) ?",
    options: ["6", "10", "13", "20"],
    correctIndex: 2,
    explanation:
      "Depuis 2017, 13 domaines restent réservés à l'accord de branche qui prime sur l'accord d'entreprise.",
  },
  {
    id: "hier-03",
    theme: "hierarchie-normes",
    question:
      "Dans les 13 domaines réservés à la branche, l'accord d'entreprise peut modifier les dispositions :",
    options: [
      "Dans un sens moins favorable uniquement",
      "Dans un sens plus favorable uniquement",
      "Librement, dans les deux sens",
      "Il ne peut pas les modifier du tout",
    ],
    correctIndex: 1,
    explanation:
      "Dans les 13 domaines réservés à la branche, l'accord d'entreprise ne peut modifier les dispositions que dans un sens plus favorable.",
  },
  {
    id: "hier-04",
    theme: "hierarchie-normes",
    question:
      "Les ordonnances de 2017 prévoient combien de domaines « verrouillables » par la branche ?",
    options: ["2", "4", "6", "10"],
    correctIndex: 1,
    explanation:
      "4 domaines peuvent être verrouillés par la branche : prévention des risques professionnels, emploi des handicapés, seuils de désignation des DS, primes de travaux dangereux.",
  },
  {
    id: "hier-05",
    theme: "hierarchie-normes",
    question:
      "Dans les domaines verrouillables, la branche peut :",
    options: [
      "Imposer des accords plus favorables aux entreprises",
      "Interdire à l'accord d'entreprise d'être moins favorable",
      "Supprimer le droit de négociation d'entreprise",
      "Remplacer le Code du travail",
    ],
    correctIndex: 1,
    explanation:
      "Dans les 4 domaines verrouillables, la branche peut interdire aux accords d'entreprise d'être moins favorables.",
  },
  {
    id: "hier-06",
    theme: "hierarchie-normes",
    question:
      "En dehors des 13 domaines réservés et des 4 verrouillables, l'accord d'entreprise :",
    options: [
      "Doit toujours respecter l'accord de branche et ne peut y déroger",
      "Prime sur l'accord de branche, même s'il est moins favorable",
      "Est interdit par le Code du travail et les ordonnances de 2017",
      "Nécessite l'approbation préalable du ministère du Travail et de la branche",
    ],
    correctIndex: 1,
    explanation:
      "Dans tous les autres domaines, l'accord d'entreprise prime, même s'il est moins favorable que l'accord de branche.",
  },
  {
    id: "hier-07",
    theme: "hierarchie-normes",
    question:
      "Les accords de performance collective (post-2017) permettent de :",
    options: [
      "Augmenter les salaires au-delà du SMIC pour tous les salariés de l'entreprise concernée",
      "Préserver/développer l'emploi, ajuster le temps de travail, la rémunération et la mobilité, même contre le contrat",
      "Supprimer temporairement le CSE pendant une période de restructuration économique",
      "Modifier les statuts juridiques de l'entreprise sans consultation des actionnaires",
    ],
    correctIndex: 1,
    explanation:
      "Les accords de performance collective permettent d'ajuster le temps de travail, la rémunération et la mobilité pour préserver/développer l'emploi, et peuvent s'imposer au contrat de travail.",
  },
  {
    id: "hier-08",
    theme: "hierarchie-normes",
    question:
      "Si un salarié refuse un accord de performance collective, quel délai a-t-il pour exprimer son refus par écrit ?",
    options: ["15 jours", "1 mois", "2 mois", "3 mois"],
    correctIndex: 1,
    explanation:
      "Le salarié dispose d'un mois pour refuser par écrit l'application d'un accord de performance collective.",
  },
  {
    id: "hier-09",
    theme: "hierarchie-normes",
    question:
      "En cas de refus d'un accord de performance collective par un salarié, le licenciement est considéré comme :",
    options: [
      "Un licenciement économique ouvrant droit au plan de sauvegarde de l'emploi",
      "Un licenciement pour faute grave privant le salarié de ses indemnités",
      "Un licenciement pour motif personnel constitutif d'une cause réelle et sérieuse",
      "Un licenciement nul pouvant entraîner la réintégration du salarié",
    ],
    correctIndex: 2,
    explanation:
      "Le licenciement pour refus d'un accord de performance collective est un licenciement pour motif personnel, considéré par nature comme ayant une cause réelle et sérieuse.",
  },
  {
    id: "hier-10",
    theme: "hierarchie-normes",
    question:
      "Parmi ces domaines, lequel fait partie des 13 domaines réservés à la branche ?",
    options: [
      "L'organisation des congés de l'entreprise",
      "Les salaires minima hiérarchiques",
      "Les primes d'ancienneté",
      "Les horaires de travail",
    ],
    correctIndex: 1,
    explanation:
      "Les salaires minima hiérarchiques font partie des 13 domaines où l'accord de branche prime sur l'accord d'entreprise.",
  },
  {
    id: "hier-11",
    theme: "hierarchie-normes",
    question:
      "Les premières dérogations au principe de faveur sont autorisées en :",
    options: ["1936", "1968", "1982", "2004"],
    correctIndex: 2,
    explanation:
      "Les lois Auroux de 1982 permettent les premières dérogations au principe de faveur, à condition que la loi l'autorise.",
  },
  {
    id: "hier-12",
    theme: "hierarchie-normes",
    question:
      "En l'absence d'accord d'entreprise, quelle norme s'applique ?",
    options: [
      "La loi uniquement",
      "L'accord de branche",
      "La décision unilatérale de l'employeur",
      "Aucune norme ne s'applique",
    ],
    correctIndex: 1,
    explanation:
      "En l'absence d'accord d'entreprise, c'est l'accord de branche qui s'applique.",
  },
  {
    id: "hier-13",
    theme: "hierarchie-normes",
    question:
      "Depuis 2012-2017, les lois et ordonnances permettent aux accords d'entreprise de :",
    options: [
      "Primer sur la Constitution et les traités internationaux ratifiés par la France",
      "S'imposer au contrat de travail même s'ils sont moins favorables",
      "Remplacer intégralement le Code du travail dans l'entreprise concernée",
      "Supprimer définitivement les conventions collectives de branche applicables",
    ],
    correctIndex: 1,
    explanation:
      "Depuis 2012-2017, les accords d'entreprise peuvent s'imposer au contrat de travail, même s'ils sont moins favorables au salarié.",
  },
];
