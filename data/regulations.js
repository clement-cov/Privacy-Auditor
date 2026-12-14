/* ==========================================================================
   CMP Luxury Observatory — Regulatory Frameworks (2024–2026 Legal Texts)
   GDPR (EU/FR), CPRA (US/CA), APPI (JP), PIPA (KR), LGPD (BR)
   ========================================================================== */

window.CMP_REGULATIONS = {
  GDPR: {
    id: 'GDPR',
    code: 'GDPR',
    shortLabel: 'GDPR',
    name: 'Règlement Général sur la Protection des Données (RGPD) & Directive ePrivacy',
    country: 'France (Union Européenne)',
    countryEn: 'France (EU)',
    countryCode: 'FR',
    flag: '🇫🇷',
    language: 'Français',
    authority: 'CNIL & EDPB (Cookie Banner Taskforce)',
    consentModel: 'Opt-In Strict (Consentement préalable)',
    latestUpdate: 'Lignes directrices CNIL & Rapport EDPB Dark Patterns (2024–2026)',
    maxPenalty: 'Jusqu\'à 20 M€ ou 4 % du CA annuel mondial',
    legalBasisSummary:
      'En France (Art. 82 loi Informatique & Libertés, Art. 5(1)(a) & Art. 7 RGPD), tout traceur non essentiel exige un consentement libre, spécifique, éclairé et univoque avant dépôt. La CNIL et l\'EDPB imposent une parité visuelle stricte entre « Tout accepter » et « Tout refuser » dès le premier niveau, sans culpabilisation ni cases pré-cochées.',
    keyArticles: [
      'RGPD Art. 5(1)(a) — Loyauté et transparence',
      'RGPD Art. 7 — Conditions du consentement libre',
      'Loi I&L Art. 82 — Transposition ePrivacy (traceurs)',
      'EDPB 03/2022 & Taskforce — Interdiction des Dark Patterns'
    ],
    uxCriteria: [
      {
        id: 'ux_parity',
        label: 'Parité visuelle Accepter / Refuser',
        ref: 'CNIL / EDPB',
        desc: 'Boutons de taille, police, contraste et proéminence strictement équivalents au 1er niveau.'
      },
      {
        id: 'ux_oneclick',
        label: 'Refus en 1 clic dès le 1er niveau',
        ref: 'CNIL Lignes directrices',
        desc: 'Possibilité de tout refuser aussi simplement que d\'accepter, sans détour par un sous-menu.'
      },
      {
        id: 'ux_nopretick',
        label: 'Aucune case pré-cochée (Niveau 2)',
        ref: 'RGPD Art. 7 / Planet49',
        desc: 'Tous les traceurs non essentiels (analytics, marketing, personnalisation) désactivés par défaut.'
      },
      {
        id: 'ux_revocation',
        label: 'Révocation permanente accessible',
        ref: 'RGPD Art. 7(3)',
        desc: 'Icône flottante ou lien pied de page permanent permettant de retirer son consentement facilement.'
      },
      {
        id: 'ux_no_obstruction',
        label: 'Absence de cookie wall & fermeture neutre',
        ref: 'CNIL / EDPB',
        desc: 'Pas de blocage d\'accès abusif ; croix de fermeture ou scroll ne valent pas consentement.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_cta',
        label: 'Intitulés CTA clairs et symétriques',
        ref: 'CNIL',
        desc: 'Libellés explicites (« Tout accepter » / « Tout refuser » ou « Continuer sans accepter ») sans ambiguïté.'
      },
      {
        id: 'wd_noguilt',
        label: 'Zéro culpabilisation (Confirmshaming)',
        ref: 'EDPB Dark Patterns',
        desc: 'Ton strictement neutre, sans manipulation émotionnelle ni double négation trompeuse.'
      },
      {
        id: 'wd_purposes',
        label: 'Finalités précises dès le 1er niveau',
        ref: 'RGPD Art. 13',
        desc: 'Description compréhensible des finalités (mesure d\'audience, publicité ciblée, personnalisation).'
      },
      {
        id: 'wd_vendors',
        label: 'Transparence sur les tiers & durée',
        ref: 'CNIL Art. 82',
        desc: 'Accès direct à la liste des partenaires/tiers, durée de conservation et politique cookies.'
      },
      {
        id: 'wd_language',
        label: 'Français natif et langage accessible',
        ref: 'RGPD Art. 12',
        desc: 'Rédaction intégrale en français clair, exempte de jargon juridique opaque ou de fragments anglais.'
      }
    ]
  },

  CPRA: {
    id: 'CPRA',
    code: 'CPRA',
    shortLabel: 'CPRA',
    name: 'California Privacy Rights Act (CCPA amendé)',
    country: 'États-Unis (Californie)',
    countryEn: 'United States (California)',
    countryCode: 'US',
    flag: '🇺🇸',
    language: 'English (US)',
    authority: 'CPPA (California Privacy Protection Agency) & Cal. AG',
    consentModel: 'Opt-Out + Global Privacy Control (GPC)',
    latestUpdate: 'CPPA Enforcement Advisory 2024-02 & Règlements CPRA (2025–2026)',
    maxPenalty: '2 500 $ à 7 500 $+ par violation (sans plafond cumulatif)',
    legalBasisSummary:
      'En Californie (Cal. Civ. Code §1798.100 et CPRA Regs §7004), le régime repose sur le « Notice at Collection » et l\'Opt-Out de la vente/partage (« Sell or Share »). L\'avis CPPA 2024-02 sanctionne sévèrement la « Symmetry in Choice » (asymétrie visuelle ou de clics) et impose le respect automatique du signal navigateur Global Privacy Control (GPC).',
    keyArticles: [
      'CPRA Regs §7004 — Symmetry in Choice & Dark Patterns',
      'CPPA Advisory 2024-02 — Avoiding Dark Patterns',
      'Cal. Civ. Code §1798.135 — Do Not Sell or Share & GPC',
      'CPRA §7012 — Notice at Collection'
    ],
    uxCriteria: [
      {
        id: 'ux_symmetry',
        label: 'Symmetry in Choice (Parité de parcours)',
        ref: 'CPRA §7004(a)(2)',
        desc: 'Refuser le ciblage / opt-out ne demande pas plus de clics ni de friction que « Accept All ».'
      },
      {
        id: 'ux_dns',
        label: 'Lien « Your Privacy Choices » visible',
        ref: '§1798.135(a)',
        desc: 'Lien persistant en pied de page (+ icône officielle CPPA Opt-Out) pour bloquer la vente/partage.'
      },
      {
        id: 'ux_gpc',
        label: 'Reconnaissance & confirmation GPC',
        ref: 'CPRA §7025',
        desc: 'Détection automatique du signal Global Privacy Control avec confirmation visible (« Opt-Out Honored »).'
      },
      {
        id: 'ux_contrast',
        label: 'Équilibre visuel sans dark patterns',
        ref: 'CPPA Adv. 2024-02',
        desc: 'Pas de bouton « Accept » surdimensionné face à un lien « Opt-Out » grisé ou dissimulé.'
      },
      {
        id: 'ux_toggle',
        label: 'Toggles opt-out clairs & sans friction',
        ref: 'CPRA §7004(a)(4)',
        desc: 'État des interrupteurs sans ambiguïté (pas de libellé inversé déroutant ni double confirmation).'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_sellshare',
        label: 'Mention explicite « Sell or Share »',
        ref: '§1798.135',
        desc: 'Utilisation des termes légaux exacts (« Do Not Sell or Share My Personal Information » / Targeted Ads).'
      },
      {
        id: 'wd_notice',
        label: 'Notice at Collection complète',
        ref: 'CPRA §7012',
        desc: 'Catégories de données collectées, finalités commerciales et durée de conservation accessibles.'
      },
      {
        id: 'wd_gpc_copy',
        label: 'Information claire sur le signal GPC',
        ref: 'CPRA §7025',
        desc: 'Explication explicite du traitement des signaux de préférence automatisés (GPC).'
      },
      {
        id: 'wd_plain',
        label: 'Langage simple sans double négation',
        ref: 'CPRA §7004(a)(1)',
        desc: 'Textes concis et compréhensibles sans formulations confuses (« Do not opt-out of not sharing »).'
      },
      {
        id: 'wd_sensitive',
        label: 'Droit de limitation des données sensibles',
        ref: '§1798.121',
        desc: 'Mention des droits californiens spécifiques et lien vers la Politique de confidentialité US/CA.'
      }
    ]
  },

  APPI: {
    id: 'APPI',
    code: 'APPI',
    shortLabel: 'APPI',
    name: 'Act on the Protection of Personal Information & TBA',
    country: 'Japon',
    countryEn: 'Japan',
    countryCode: 'JP',
    flag: '🇯🇵',
    language: '日本語 (Japonais)',
    authority: 'PPC (Personal Information Protection Commission) & MIC (TBA)',
    consentModel: 'Opt-In PRI (Art. 26-2) + Notice TBA',
    latestUpdate: 'Lignes directrices PPC sur les PRI & Réforme TBA External Transmission (2024–2026)',
    maxPenalty: 'Jusqu\'à 100 M¥ + surcharges administratives (réforme APPI)',
    legalBasisSummary:
      'Au Japon, les cookies relèvent des « Personally Referable Information » (PRI, Art. 26-2 APPI) : un consentement préalable est requis dès qu\'un tiers destinataire peut les relier à une identité personnelle. Parallèlement, la loi sur les télécommunications (TBA — External Data Transmission Regulation) impose une transparence précise sur les données transmises à des tiers.',
    keyArticles: [
      'APPI Art. 26-2 / Art. 31 — Provision de PRI à des tiers',
      'TBA Art. 27-12 — External Data Transmission (MIC)',
      'PPC Guidelines — Consentement éclairé & transferts hors Japon',
      'APPI Révision 2025–2026 — Surcharges & contrôle Ad-Tech'
    ],
    uxCriteria: [
      {
        id: 'ux_pri_optin',
        label: 'Blocage préalable des traceurs PRI tiers',
        ref: 'APPI Art. 31',
        desc: 'Les cookies publicitaires reliables à un profil tiers ne se déclenchent qu\'après choix positif ou opt-out clair.'
      },
      {
        id: 'ux_tba_access',
        label: 'Accès direct à la notice TBA (外部送信)',
        ref: 'TBA Art. 27-12',
        desc: 'Accès en 1 clic depuis la bannière ou le footer à la liste des transmissions externes (destination & données).'
      },
      {
        id: 'ux_balance',
        label: 'Équilibre visuel des actions',
        ref: 'PPC Best Practices',
        desc: 'Boutons « すべて同意 » et « 拒否 / 設定 » équilibrés sans manipulation visuelle agressive.'
      },
      {
        id: 'ux_granular',
        label: 'Contrôle granulaire par catégorie',
        ref: 'PPC / TBA',
        desc: 'Centre de préférences permettant de désactiver séparément publicité ciblée et analytics.'
      },
      {
        id: 'ux_persistent',
        label: 'Modification ultérieure accessible',
        ref: 'PPC Guidelines',
        desc: 'Lien permanent en pied de page (« Cookie設定 ») permettant de revoir ses choix à tout moment.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_pri_term',
        label: 'Mention des PRI (個人関連情報) & liaison tiers',
        ref: 'APPI Art. 31',
        desc: 'Explication claire du statut des identifiants cookies et du croisement éventuel par des tiers.'
      },
      {
        id: 'wd_tba_detail',
        label: 'Transparence TBA (destinataires & finalités)',
        ref: 'TBA Art. 27-12',
        desc: 'Identification des types d\'informations transmises, noms des prestataires externes et usages.'
      },
      {
        id: 'wd_crossborder',
        label: 'Mention des transferts transfrontaliers',
        ref: 'APPI Art. 28',
        desc: 'Information sur les transferts de données hors du Japon (UE/US) et pays destinataires.'
      },
      {
        id: 'wd_jp_native',
        label: 'Japonais naturel et complet (日本語)',
        ref: 'PPC Transparence',
        desc: 'Traduction intégrale en japonais idiomatique sans blocs laissés en anglais dans le centre de préférences.'
      },
      {
        id: 'wd_neutral',
        label: 'Formulation claire et non ambiguë',
        ref: 'PPC',
        desc: 'Libellés explicites sans formulations incitatives trompeuses ni opacité sur l\'opt-out.'
      }
    ]
  },

  PIPA: {
    id: 'PIPA',
    code: 'PIPA',
    shortLabel: 'PIPA',
    name: 'Personal Information Protection Act (개인정보 보호법)',
    country: 'Corée du Sud',
    countryEn: 'South Korea',
    countryCode: 'KR',
    flag: '🇰🇷',
    language: '한국어 (Coréen)',
    authority: 'PIPC (Personal Information Protection Commission)',
    consentModel: 'Opt-In Comportemental Strict (PIPC 2024–2026)',
    latestUpdate: 'Directive PIPC Behavioral Data (2024) & Amendement PIPA (11 sept. 2026)',
    maxPenalty: 'Jusqu\'à 10 % du CA annuel total (amendement sept. 2026)',
    legalBasisSummary:
      'En Corée du Sud, la PIPC considère les cookies et identifiants comportementaux (행태정보) comme des données personnelles dès lors qu\'ils sont reliables à un individu. Depuis la directive PIPC 2024 sur la publicité ciblée et l\'amendement PIPA entré en vigueur le 11 septembre 2026 (plafond porté à 10 % du CA), le consentement informé et le contrôle opt-out granulaire sont strictement audités.',
    keyArticles: [
      'PIPA Amendement (11 sept. 2026) — Surcharge jusqu\'à 10 % du CA',
      'PIPC Policy Direction (2024) — Données comportementales (행태정보)',
      'PIPA Art. 15 & Art. 22 — Consentement séparé & explicite',
      'PIPA Art. 23 — Restriction stricte des données comportementales sensibles'
    ],
    uxCriteria: [
      {
        id: 'ux_optin_behav',
        label: 'Consentement préalable traceurs comportementaux',
        ref: 'PIPC 2024 / Art. 15',
        desc: 'Blocage des pixels publicitaires tiers avant action explicite de l\'utilisateur.'
      },
      {
        id: 'ux_separate',
        label: 'Choix séparé & cases non pré-cochées',
        ref: 'PIPA Art. 22',
        desc: 'Séparation nette entre cookies essentiels et publicité ciblée ; aucune case pré-cochée.'
      },
      {
        id: 'ux_nowall',
        label: 'Absence de cookie wall bloquant',
        ref: 'PIPA Art. 16(3)',
        desc: 'L\'accès au catalogue e-commerce n\'est pas refusé si l\'utilisateur rejette les traceurs marketing.'
      },
      {
        id: 'ux_easy_optout',
        label: 'Parcours de refus / retrait simplifié',
        ref: 'PIPC Guidelines',
        desc: 'Bouton de refus visible au 1er niveau et accès permanent aux paramètres cookies en pied de page.'
      },
      {
        id: 'ux_visual_fair',
        label: 'Absence de biais visuel (Dark Patterns)',
        ref: 'PIPC / KFTC',
        desc: 'Hiérarchie équilibrée entre acceptation et refus, sans bouton piège ni fermeture trompeuse.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_behav_disclosure',
        label: 'Divulgation explicite des 행태정보 (Behavioral Data)',
        ref: 'PIPC 2024',
        desc: 'Description claire des données comportementales collectées, méthode de collecte et finalité publicitaire.'
      },
      {
        id: 'wd_retention',
        label: 'Mention durée de conservation & tiers (수탁/제3자)',
        ref: 'PIPA Art. 17 & 30',
        desc: 'Indication des durées de conservation, destinataires tiers et transferts internationaux hors Corée.'
      },
      {
        id: 'wd_roles',
        label: 'Distinction éditeur / partenaires publicitaires',
        ref: 'PIPC Policy Direction',
        desc: 'Transparence sur le rôle de la Maison (éditeur) versus les régies publicitaires tierces.'
      },
      {
        id: 'wd_kr_native',
        label: 'Coréen intégral & lisible (한국어)',
        ref: 'PIPA Art. 30',
        desc: 'Bannière, boutons et centre de préférences entièrement rédigés en coréen clair et conforme.'
      },
      {
        id: 'wd_rights',
        label: 'Rappel du droit de refus sans préjudice',
        ref: 'PIPA Art. 15(2)',
        desc: 'Mention explicite du droit de refuser les cookies non essentiels et des modalités de retrait.'
      }
    ]
  },

  LGPD: {
    id: 'LGPD',
    code: 'LGPD',
    shortLabel: 'LGPD',
    aliasNote: 'Brésil (souvent noté LGPR)',
    name: 'Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018)',
    country: 'Brésil',
    countryEn: 'Brazil',
    countryCode: 'BR',
    flag: '🇧🇷',
    language: 'Português (BR)',
    authority: 'ANPD (Autoridade Nacional de Proteção de Dados)',
    consentModel: 'Opt-In ANPD (Guia Orientativo Cookies)',
    latestUpdate: 'ANPD Guia Orientativo sobre Cookies e Proteção de Dados (2024–2026)',
    maxPenalty: 'Jusqu\'à 2 % du CA Brésil (plafonné à 50 M R$ par infraction)',
    legalBasisSummary:
      'Au Brésil, la LGPD (Art. 6, 7, 8 & 9) et le Guia Orientativo de l\'ANPD alignent les bannières cookies sur les standards les plus exigeants : blocage préalable des traceurs non essentiels, bouton « Rejeitar Tudo » de même proéminence que « Aceitar Tudo » dès le 1er niveau, interdiction du consentement implicite par navigation, et rédaction impérative en portugais.',
    keyArticles: [
      'LGPD Art. 6 & Art. 8 — Consentement libre, informé et univoque',
      'LGPD Art. 8 §5 — Révocation aussi simple que l\'accord',
      'LGPD Art. 9 — Transparence claire et accessible',
      'ANPD Guia Orientativo — Interdiction des Padrões Obscuros'
    ],
    uxCriteria: [
      {
        id: 'ux_br_parity',
        label: 'Parité visuelle « Aceitar » / « Rejeitar Tudo »',
        ref: 'ANPD Guia Cookies',
        desc: 'Boutons Accepter et Rejeter de même taille, couleur/contraste équilibré et même visibilité.'
      },
      {
        id: 'ux_br_layer1',
        label: 'Rejet direct dès le 1er niveau',
        ref: 'ANPD Guia Cookies',
        desc: 'Bouton « Rejeitar Tudo » immédiatement accessible sans obliger à ouvrir les paramètres.'
      },
      {
        id: 'ux_br_nopretick',
        label: 'Blocage préalable & zéro case pré-cochée',
        ref: 'LGPD Art. 8',
        desc: 'Aucun cookie marketing/analytics chargé au landing ; toggles désactivés par défaut.'
      },
      {
        id: 'ux_br_revoke',
        label: 'Révocation permanente facile (Art. 8 §5)',
        ref: 'LGPD Art. 8 §5',
        desc: 'Lien « Preferências de Cookies » ou icône persistante accessible sur chaque page.'
      },
      {
        id: 'ux_br_noimplied',
        label: 'Pas de consentement implicite ni cookie wall',
        ref: 'ANPD / Art. 8',
        desc: 'Naviguer ou fermer la bannière ne vaut pas acceptation ; accès au site garanti sans tracking.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_br_pt',
        label: 'Portugais brésilien intégral (PT-BR)',
        ref: 'LGPD Art. 9 / ANPD',
        desc: '100 % des textes, boutons et catégories rédigés en portugais brésilien (zéro fallback anglais).'
      },
      {
        id: 'wd_br_noimplied_text',
        label: 'Absence de mention de consentement tacite',
        ref: 'ANPD Guia',
        desc: 'Aucune formule illicite type « Ao continuar navegando, você concorda com os cookies ».'
      },
      {
        id: 'wd_br_granular',
        label: 'Finalités granulaires & compréhensibles',
        ref: 'LGPD Art. 9',
        desc: 'Explication claire de chaque catégorie (estritamente necessários, desempenho, publicidade) sans jargon.'
      },
      {
        id: 'wd_br_dpo',
        label: 'Transparence tiers, durée & Encarregado (DPO)',
        ref: 'LGPD Art. 9 & 41',
        desc: 'Lien direct vers la Política de Cookies / Privacidade mentionnant les droits LGPD et le DPO.'
      },
      {
        id: 'wd_br_neutral',
        label: 'Libellés neutres sans padrões obscuros',
        ref: 'LGPD Art. 6 (Boa-fé)',
        desc: 'Absence de pression psychologique ou d\'ambiguïté sur les effets du bouton de refus.'
      }
    ]
  }
};

window.CMP_REGULATION_ORDER = ['GDPR', 'CPRA', 'APPI', 'PIPA', 'LGPD'];
