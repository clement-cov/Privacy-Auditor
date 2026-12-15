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
        shortLabel: 'Parité boutons',
        shortLabelEn: 'Button parity',
        ref: 'CNIL / EDPB',
        desc: 'Boutons de taille, police, contraste et proéminence strictement équivalents au 1er niveau.',
        recommendation: 'Appliquer exactement la même hauteur, largeur minimale, taille de police et contraste WCAG (≥ 4,5:1) aux boutons « Tout accepter » et « Tout refuser » sur le 1er niveau.'
      },
      {
        id: 'ux_oneclick',
        label: 'Refus en 1 clic dès le 1er niveau',
        shortLabel: 'Refus 1 clic',
        shortLabelEn: '1-click reject',
        ref: 'CNIL Lignes directrices',
        desc: 'Possibilité de tout refuser aussi simplement que d\'accepter, sans détour par un sous-menu.',
        recommendation: 'Placer un bouton « Tout refuser » (ou « Continuer sans accepter ») actif en 1 clic directement au 1er niveau, côte à côte avec « Tout accepter ».'
      },
      {
        id: 'ux_nopretick',
        label: 'Aucune case pré-cochée (Niveau 2)',
        shortLabel: 'Cases pré-cochées',
        shortLabelEn: 'Pre-ticked boxes',
        ref: 'RGPD Art. 7 / Planet49',
        desc: 'Tous les traceurs non essentiels (analytics, marketing, personnalisation) désactivés par défaut.',
        recommendation: 'Basculer par défaut à OFF tous les interrupteurs non essentiels dans le centre de préférences et bloquer les tags via GTM/CMP avant consentement explicite.'
      },
      {
        id: 'ux_revocation',
        label: 'Révocation permanente accessible',
        shortLabel: 'Révocation',
        shortLabelEn: 'Revocation access',
        ref: 'RGPD Art. 7(3)',
        desc: 'Icône flottante ou lien pied de page permanent permettant de retirer son consentement facilement.',
        recommendation: 'Rendre visible en permanence un lien « Gérer mes cookies » en pied de page (et/ou un badge discret) rouvrant le centre de préférences en 1 clic.'
      },
      {
        id: 'ux_no_obstruction',
        label: 'Absence de cookie wall & fermeture neutre',
        shortLabel: 'Fermeture neutre',
        shortLabelEn: 'Neutral close',
        ref: 'CNIL / EDPB',
        desc: 'Pas de blocage d\'accès abusif ; croix de fermeture ou scroll ne valent pas consentement.',
        recommendation: 'Garantir l\'accès complet au site après refus et configurer la croix de fermeture (si présente) pour équivaloir strictement à un refus total.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_cta',
        label: 'Intitulés CTA clairs et symétriques',
        shortLabel: 'Libellés CTA',
        shortLabelEn: 'CTA wording',
        ref: 'CNIL',
        desc: 'Libellés explicites (« Tout accepter » / « Tout refuser » ou « Continuer sans accepter ») sans ambiguïté.',
        recommendation: 'Remplacer les libellés vagues (« Fermer », « Gérer ») par des paires symétriques explicites : « Tout accepter » et « Tout refuser ».'
      },
      {
        id: 'wd_noguilt',
        label: 'Zéro culpabilisation (Confirmshaming)',
        shortLabel: 'Ton neutre',
        shortLabelEn: 'Neutral tone',
        ref: 'EDPB Dark Patterns',
        desc: 'Ton strictement neutre, sans manipulation émotionnelle ni double négation trompeuse.',
        recommendation: 'Réécrire tout texte culpabilisant ou ambigu dans un registre factuel et neutre, sans double négation ni incitation à accepter.'
      },
      {
        id: 'wd_purposes',
        label: 'Finalités précises dès le 1er niveau',
        shortLabel: 'Finalités N1',
        shortLabelEn: 'Layer-1 purposes',
        ref: 'RGPD Art. 13',
        desc: 'Description compréhensible des finalités (mesure d\'audience, publicité ciblée, personnalisation).',
        recommendation: 'Lister explicitement dès le 1er niveau les 3 à 4 grandes finalités (fonctionnement, mesure d\'audience, personnalisation, publicité ciblée) en phrases courtes.'
      },
      {
        id: 'wd_vendors',
        label: 'Transparence sur les tiers & durée',
        shortLabel: 'Tiers & durées',
        shortLabelEn: 'Vendors & retention',
        ref: 'CNIL Art. 82',
        desc: 'Accès direct à la liste des partenaires/tiers, durée de conservation et politique cookies.',
        recommendation: 'Ajouter dès le 1er niveau un lien direct vers la liste complète des partenaires/tiers (nombre + identité) et préciser la durée de validité du choix (6 mois recommandés CNIL).'
      },
      {
        id: 'wd_language',
        label: 'Français natif et langage accessible',
        shortLabel: 'Langue FR',
        shortLabelEn: 'French copy',
        ref: 'RGPD Art. 12',
        desc: 'Rédaction intégrale en français clair, exempte de jargon juridique opaque ou de fragments anglais.',
        recommendation: 'Traduire intégralement en français courant les descriptions de catégories et noms de finalités au niveau 2 (supprimer tout bloc résiduel en anglais).'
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
        shortLabel: 'Symétrie parcours',
        shortLabelEn: 'Symmetry in Choice',
        ref: 'CPRA §7004(a)(2)',
        desc: 'Refuser le ciblage / opt-out ne demande pas plus de clics ni de friction que « Accept All ».',
        recommendation: 'Ajouter un bouton d\'opt-out / « Reject Non-Essential » en 1 clic au même niveau que « Accept All » afin de respecter strictement CPRA §7004 (Symmetry in Choice).'
      },
      {
        id: 'ux_dns',
        label: 'Lien « Your Privacy Choices » visible',
        shortLabel: 'Lien Privacy Choices',
        shortLabelEn: 'Privacy Choices link',
        ref: '§1798.135(a)',
        desc: 'Lien persistant en pied de page (+ icône officielle CPPA Opt-Out) pour bloquer la vente/partage.',
        recommendation: 'Afficher en pied de page le lien « Your Privacy Choices » accompagné de l\'icône officielle bleue/blanche CPPA ouvrant directement le toggle Opt-Out.'
      },
      {
        id: 'ux_gpc',
        label: 'Reconnaissance & confirmation GPC',
        shortLabel: 'Signal GPC',
        shortLabelEn: 'GPC confirmation',
        ref: 'CPRA §7025',
        desc: 'Détection automatique du signal Global Privacy Control avec confirmation visible (« Opt-Out Honored »).',
        recommendation: 'Activer l\'écoute native de `navigator.globalPrivacyControl` dans la CMP et afficher un badge visible « Opt-Out Preference Signal Honored » lorsque GPC est détecté.'
      },
      {
        id: 'ux_contrast',
        label: 'Équilibre visuel sans dark patterns',
        shortLabel: 'Équilibre visuel',
        shortLabelEn: 'Visual balance',
        ref: 'CPPA Adv. 2024-02',
        desc: 'Pas de bouton « Accept » surdimensionné face à un lien « Opt-Out » grisé ou dissimulé.',
        recommendation: 'Harmoniser la taille, la graisse et le contraste des CTA « Accept All » et « Reject / Opt-Out » pour éliminer tout biais visuel (CPPA Advisory 2024-02).'
      },
      {
        id: 'ux_toggle',
        label: 'Toggles opt-out clairs & sans friction',
        shortLabel: 'Toggles opt-out',
        shortLabelEn: 'Opt-out toggles',
        ref: 'CPRA §7004(a)(4)',
        desc: 'État des interrupteurs sans ambiguïté (pas de libellé inversé déroutant ni double confirmation).',
        recommendation: 'Utiliser des libellés positifs explicites (« Sale / Sharing of Personal Information: OFF ») avec sauvegarde immédiate en 1 clic sans pop-up de re-confirmation.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_sellshare',
        label: 'Mention explicite « Sell or Share »',
        shortLabel: 'Mention Sell/Share',
        shortLabelEn: 'Sell/Share wording',
        ref: '§1798.135',
        desc: 'Utilisation des termes légaux exacts (« Do Not Sell or Share My Personal Information » / Targeted Ads).',
        recommendation: 'Intégrer la formulation réglementaire exacte « Do Not Sell or Share My Personal Information » et mentionner explicitement le « Cross-Context Behavioral Advertising ».'
      },
      {
        id: 'wd_notice',
        label: 'Notice at Collection complète',
        shortLabel: 'Notice at Collection',
        shortLabelEn: 'Notice at Collection',
        ref: 'CPRA §7012',
        desc: 'Catégories de données collectées, finalités commerciales et durée de conservation accessibles.',
        recommendation: 'Lier directement un « Notice at Collection » listant les catégories de PI collectées, leurs finalités commerciales et la durée de conservation par catégorie (§7012).'
      },
      {
        id: 'wd_gpc_copy',
        label: 'Information claire sur le signal GPC',
        shortLabel: 'Texte GPC',
        shortLabelEn: 'GPC disclosure',
        ref: 'CPRA §7025',
        desc: 'Explication explicite du traitement des signaux de préférence automatisés (GPC).',
        recommendation: 'Ajouter une phrase dédiée dans le bandeau et le centre de préférences confirmant que les signaux Global Privacy Control (GPC) sont honorés sans friction.'
      },
      {
        id: 'wd_plain',
        label: 'Langage simple sans double négation',
        shortLabel: 'Langage simple',
        shortLabelEn: 'Plain language',
        ref: 'CPRA §7004(a)(1)',
        desc: 'Textes concis et compréhensibles sans formulations confuses (« Do not opt-out of not sharing »).',
        recommendation: 'Simplifier la microcopie du niveau 2 en anglais clair (niveau grand public), en supprimant toute double négation ou formulation juridique lourde.'
      },
      {
        id: 'wd_sensitive',
        label: 'Droit de limitation des données sensibles',
        shortLabel: 'Données sensibles',
        shortLabelEn: 'Sensitive PI rights',
        ref: '§1798.121',
        desc: 'Mention des droits californiens spécifiques et lien vers la Politique de confidentialité US/CA.',
        recommendation: 'Mentionner explicitement le droit « Limit the Use of My Sensitive Personal Information » (§1798.121) et lier la section California Privacy Notice dédiée.'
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
        shortLabel: 'Opt-in PRI tiers',
        shortLabelEn: 'PRI prior opt-in',
        ref: 'APPI Art. 31',
        desc: 'Les cookies publicitaires reliables à un profil tiers ne se déclenchent qu\'après choix positif ou opt-out clair.',
        recommendation: 'Conditionner le déclenchement des pixels publicitaires tiers (PRI reliables à une identité, APPI Art. 31) à un opt-in explicite dans la CMP.'
      },
      {
        id: 'ux_tba_access',
        label: 'Accès direct à la notice TBA (外部送信)',
        shortLabel: 'Accès notice TBA',
        shortLabelEn: 'TBA notice access',
        ref: 'TBA Art. 27-12',
        desc: 'Accès en 1 clic depuis la bannière ou le footer à la liste des transmissions externes (destination & données).',
        recommendation: 'Placer un lien direct « 外部送信について » (Notice TBA Art. 27-12) dès le 1er niveau de la bannière pointant vers le tableau des prestataires externes.'
      },
      {
        id: 'ux_balance',
        label: 'Équilibre visuel des actions',
        shortLabel: 'Équilibre boutons',
        shortLabelEn: 'Button balance',
        ref: 'PPC Best Practices',
        desc: 'Boutons « すべて同意 » et « 拒否 / 設定 » équilibrés sans manipulation visuelle agressive.',
        recommendation: 'Donner un poids visuel équivalent (même hauteur et contraste net) aux boutons « すべて同意する » et « すべて拒否する / 必須のみ許可 ».'
      },
      {
        id: 'ux_granular',
        label: 'Contrôle granulaire par catégorie',
        shortLabel: 'Contrôle granulaire',
        shortLabelEn: 'Granular controls',
        ref: 'PPC / TBA',
        desc: 'Centre de préférences permettant de désactiver séparément publicité ciblée et analytics.',
        recommendation: 'Exposer des toggles granulaires séparés (Analyse / Publicité ciblée / Personnalisation) désactivés par défaut pour les traceurs publicitaires.'
      },
      {
        id: 'ux_persistent',
        label: 'Modification ultérieure accessible',
        shortLabel: 'Lien Cookie設定',
        shortLabelEn: 'Persistent link',
        ref: 'PPC Guidelines',
        desc: 'Lien permanent en pied de page (« Cookie設定 ») permettant de revoir ses choix à tout moment.',
        recommendation: 'Maintenir un lien fixe « Cookie設定 » dans le pied de page japonais permettant de modifier ou retirer son choix en 1 clic.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_pri_term',
        label: 'Mention des PRI (個人関連情報) & liaison tiers',
        shortLabel: 'Mention PRI',
        shortLabelEn: 'PRI disclosure',
        ref: 'APPI Art. 31',
        desc: 'Explication claire du statut des identifiants cookies et du croisement éventuel par des tiers.',
        recommendation: 'Mentionner explicitement les « 個人関連情報 » (PRI) et expliquer comment les identifiants cookies peuvent être associés à des données personnelles par des tiers.'
      },
      {
        id: 'wd_tba_detail',
        label: 'Transparence TBA (destinataires & finalités)',
        shortLabel: 'Détail TBA',
        shortLabelEn: 'TBA recipients',
        ref: 'TBA Art. 27-12',
        desc: 'Identification des types d\'informations transmises, noms des prestataires externes et usages.',
        recommendation: 'Publier un tableau TBA complet indiquant pour chaque outil tiers : les données envoyées, le nom du destinataire et la finalité exacte.'
      },
      {
        id: 'wd_crossborder',
        label: 'Mention des transferts transfrontaliers',
        shortLabel: 'Transferts hors JP',
        shortLabelEn: 'Cross-border notice',
        ref: 'APPI Art. 28',
        desc: 'Information sur les transferts de données hors du Japon (UE/US) et pays destinataires.',
        recommendation: 'Ajouter la mention APPI Art. 28 précisant les pays destinataires hors Japon (UE/US) et les garanties contractuelles appliquées.'
      },
      {
        id: 'wd_jp_native',
        label: 'Japonais naturel et complet (日本語)',
        shortLabel: 'Japonais complet',
        shortLabelEn: 'Full Japanese copy',
        ref: 'PPC Transparence',
        desc: 'Traduction intégrale en japonais idiomatique sans blocs laissés en anglais dans le centre de préférences.',
        recommendation: 'Vérifier et traduire en japonais naturel 100 % des descriptions de catégories et noms de cookies du niveau 2 (zéro texte anglais résiduel).'
      },
      {
        id: 'wd_neutral',
        label: 'Formulation claire et non ambiguë',
        shortLabel: 'Clarté libellés',
        shortLabelEn: 'Clear wording',
        ref: 'PPC',
        desc: 'Libellés explicites sans formulations incitatives trompeuses ni opacité sur l\'opt-out.',
        recommendation: 'Adopter des libellés neutres et explicites décrivant sans ambiguïté l\'effet de l\'acceptation et du refus des cookies.'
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
        shortLabel: 'Opt-in comportemental',
        shortLabelEn: 'Behavioral opt-in',
        ref: 'PIPC 2024 / Art. 15',
        desc: 'Blocage des pixels publicitaires tiers avant action explicite de l\'utilisateur.',
        recommendation: 'Bloquer tous les pixels de publicité comportementale (행태정보) au chargement tant que l\'utilisateur n\'a pas cliqué sur un choix explicite.'
      },
      {
        id: 'ux_separate',
        label: 'Choix séparé & cases non pré-cochées',
        shortLabel: 'Choix séparé',
        shortLabelEn: 'Separate toggles',
        ref: 'PIPA Art. 22',
        desc: 'Séparation nette entre cookies essentiels et publicité ciblée ; aucune case pré-cochée.',
        recommendation: 'Séparer clairement cookies essentiels et publicité ciblée avec des cases décochées par défaut (PIPA Art. 22).'
      },
      {
        id: 'ux_nowall',
        label: 'Absence de cookie wall bloquant',
        shortLabel: 'Sans cookie wall',
        shortLabelEn: 'No cookie wall',
        ref: 'PIPA Art. 16(3)',
        desc: 'L\'accès au catalogue e-commerce n\'est pas refusé si l\'utilisateur rejette les traceurs marketing.',
        recommendation: 'Garantir l\'accès complet au site et au parcours d\'achat même en cas de refus total des traceurs marketing (PIPA Art. 16(3)).'
      },
      {
        id: 'ux_easy_optout',
        label: 'Parcours de refus / retrait simplifié',
        shortLabel: 'Refus simplifié',
        shortLabelEn: 'Easy opt-out',
        ref: 'PIPC Guidelines',
        desc: 'Bouton de refus visible au 1er niveau et accès permanent aux paramètres cookies en pied de page.',
        recommendation: 'Afficher un bouton « 모두 거부 » (ou « 필수만 허용 ») directement au 1er niveau et un lien persistant « 쿠키 설정 » visible sur desktop et mobile.'
      },
      {
        id: 'ux_visual_fair',
        label: 'Absence de biais visuel (Dark Patterns)',
        shortLabel: 'Équilibre visuel',
        shortLabelEn: 'Visual fairness',
        ref: 'PIPC / KFTC',
        desc: 'Hiérarchie équilibrée entre acceptation et refus, sans bouton piège ni fermeture trompeuse.',
        recommendation: 'Équilibrer la taille, le contraste et le positionnement de « 모두 동의 » et « 모두 거부 » afin d\'écarter tout risque de dark pattern PIPC.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_behav_disclosure',
        label: 'Divulgation explicite des 행태정보 (Behavioral Data)',
        shortLabel: 'Notice 행태정보',
        shortLabelEn: 'Behavioral notice',
        ref: 'PIPC 2024',
        desc: 'Description claire des données comportementales collectées, méthode de collecte et finalité publicitaire.',
        recommendation: 'Ajouter dès le 1er niveau une mention explicite des données comportementales (« 행태정보 »), de leur mode de collecte et de leur finalité publicitaire.'
      },
      {
        id: 'wd_retention',
        label: 'Mention durée de conservation & tiers (수탁/제3자)',
        shortLabel: 'Durées & tiers',
        shortLabelEn: 'Retention & vendors',
        ref: 'PIPA Art. 17 & 30',
        desc: 'Indication des durées de conservation, destinataires tiers et transferts internationaux hors Corée.',
        recommendation: 'Indiquer explicitement les durées de conservation, les sous-traitants/tiers (수탁/제3자) et les transferts internationaux hors Corée (PIPA Art. 17 & 30).'
      },
      {
        id: 'wd_roles',
        label: 'Distinction éditeur / partenaires publicitaires',
        shortLabel: 'Rôles éditeur/régies',
        shortLabelEn: 'Publisher/ad roles',
        ref: 'PIPC Policy Direction',
        desc: 'Transparence sur le rôle de la Maison (éditeur) versus les régies publicitaires tierces.',
        recommendation: 'Distinguer clairement dans la notice les données collectées en first-party par la Maison de celles collectées par les régies publicitaires tierces (PIPC 2024).'
      },
      {
        id: 'wd_kr_native',
        label: 'Coréen intégral & lisible (한국어)',
        shortLabel: 'Coréen complet',
        shortLabelEn: 'Full Korean copy',
        ref: 'PIPA Art. 30',
        desc: 'Bannière, boutons et centre de préférences entièrement rédigés en coréen clair et conforme.',
        recommendation: 'Traduire intégralement en coréen (한국어) toutes les catégories de cookies et descriptions techniques du centre de préférences.'
      },
      {
        id: 'wd_rights',
        label: 'Rappel du droit de refus sans préjudice',
        shortLabel: 'Droit de refus',
        shortLabelEn: 'Right to refuse',
        ref: 'PIPA Art. 15(2)',
        desc: 'Mention explicite du droit de refuser les cookies non essentiels et des modalités de retrait.',
        recommendation: 'Inclure la phrase légale rappelant que l\'utilisateur peut refuser les cookies non essentiels sans restriction d\'accès aux services de base (PIPA Art. 15(2)).'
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
        shortLabel: 'Parité boutons',
        shortLabelEn: 'Button parity',
        ref: 'ANPD Guia Cookies',
        desc: 'Boutons Accepter et Rejeter de même taille, couleur/contraste équilibré et même visibilité.',
        recommendation: 'Donner exactement le même style, la même taille et un contraste équivalent à « Aceitar todos » et « Rejeitar todos » selon le Guia Orientativo de l\'ANPD.'
      },
      {
        id: 'ux_br_layer1',
        label: 'Rejet direct dès le 1er niveau',
        shortLabel: 'Rejet 1er niveau',
        shortLabelEn: 'Layer-1 reject',
        ref: 'ANPD Guia Cookies',
        desc: 'Bouton « Rejeitar Tudo » immédiatement accessible sans obliger à ouvrir les paramètres.',
        recommendation: 'Ajouter un bouton direct « Rejeitar todos » dès le 1er niveau de la bannière sans obliger l\'utilisateur à passer par « Configurações ».'
      },
      {
        id: 'ux_br_nopretick',
        label: 'Blocage préalable & zéro case pré-cochée',
        shortLabel: 'Blocage préalable',
        shortLabelEn: 'Prior blocking',
        ref: 'LGPD Art. 8',
        desc: 'Aucun cookie marketing/analytics chargé au landing ; toggles désactivés par défaut.',
        recommendation: 'Bloquer tous les scripts analytiques et publicitaires avant clic et laisser les catégories non essentielles sur OFF par défaut (LGPD Art. 8).'
      },
      {
        id: 'ux_br_revoke',
        label: 'Révocation permanente facile (Art. 8 §5)',
        shortLabel: 'Révocation',
        shortLabelEn: 'Revocation access',
        ref: 'LGPD Art. 8 §5',
        desc: 'Lien « Preferências de Cookies » ou icône persistante accessible sur chaque page.',
        recommendation: 'Afficher un lien permanent « Preferências de Cookies » en pied de page permettant la révocation en autant de clics que l\'acceptation (LGPD Art. 8 §5).'
      },
      {
        id: 'ux_br_noimplied',
        label: 'Pas de consentement implicite ni cookie wall',
        shortLabel: 'Sans accord tacite',
        shortLabelEn: 'No implied consent',
        ref: 'ANPD / Art. 8',
        desc: 'Naviguer ou fermer la bannière ne vaut pas acceptation ; accès au site garanti sans tracking.',
        recommendation: 'Supprimer tout déclenchement sur scroll/navigation et garantir l\'accès complet au catalogue après rejet ou fermeture.'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_br_pt',
        label: 'Portugais brésilien intégral (PT-BR)',
        shortLabel: 'Portugais complet',
        shortLabelEn: 'Full PT-BR copy',
        ref: 'LGPD Art. 9 / ANPD',
        desc: '100 % des textes, boutons et catégories rédigés en portugais brésilien (zéro fallback anglais).',
        recommendation: 'Traduire intégralement en portugais brésilien (PT-BR) les sous-catégories, noms de cookies et descriptions laissés en anglais dans la CMP.'
      },
      {
        id: 'wd_br_noimplied_text',
        label: 'Absence de mention de consentement tacite',
        shortLabel: 'Zéro accord tacite',
        shortLabelEn: 'No tacit wording',
        ref: 'ANPD Guia',
        desc: 'Aucune formule illicite type « Ao continuar navegando, você concorda com os cookies ».',
        recommendation: 'Supprimer toute mention de consentement tacite par navigation (« Ao navegar, você aceita… ») et formuler un choix explicite libre et informé.'
      },
      {
        id: 'wd_br_granular',
        label: 'Finalités granulaires & compréhensibles',
        shortLabel: 'Finalités granulaires',
        shortLabelEn: 'Granular purposes',
        ref: 'LGPD Art. 9',
        desc: 'Explication claire de chaque catégorie (estritamente necessários, desempenho, publicidade) sans jargon.',
        recommendation: 'Détailler de manière granulaire et accessible chaque finalité (estritamente necessários, desempenho, personalização, publicidade) dès le bandeau ou N2.'
      },
      {
        id: 'wd_br_dpo',
        label: 'Transparence tiers, durée & Encarregado (DPO)',
        shortLabel: 'DPO & tiers',
        shortLabelEn: 'DPO & vendors',
        ref: 'LGPD Art. 9 & 41',
        desc: 'Lien direct vers la Política de Cookies / Privacidade mentionnant les droits LGPD et le DPO.',
        recommendation: 'Ajouter un lien direct vers la Política de Privacidade mentionnant les coordonnées de l\'Encarregado (DPO, LGPD Art. 41) et la durée de conservation.'
      },
      {
        id: 'wd_br_neutral',
        label: 'Libellés neutres sans padrões obscuros',
        shortLabel: 'Libellés neutres',
        shortLabelEn: 'Neutral labels',
        ref: 'LGPD Art. 6 (Boa-fé)',
        desc: 'Absence de pression psychologique ou d\'ambiguïté sur les effets du bouton de refus.',
        recommendation: 'Utiliser un ton strictement neutre et factuel sur tous les CTA et descriptions pour respecter le principe de bonne foi (LGPD Art. 6).'
      }
    ]
  },

  PIPL: {
    id: 'PIPL',
    code: 'PIPL',
    shortLabel: 'PIPL',
    name: 'Personal Information Protection Law (个人信息保护法) & Mesures CAC',
    country: 'Chine',
    countryEn: 'China',
    countryCode: 'CN',
    flag: '🇨🇳',
    language: '简体中文 (Chinois simplifié)',
    authority: 'CAC (Cyberspace Administration of China), MIIT & TC260',
    consentModel: 'Opt-In & Consentement Séparé (单独同意)',
    latestUpdate: 'Mesures d\'audit de conformité CAC (1er mai 2025) & Standards TC260 (2025–2026)',
    maxPenalty: 'Jusqu\'à 50 M RMB ou 5 % du CA annuel + responsabilité dirigeants',
    legalBasisSummary:
      'En Chine continentale, la PIPL (Art. 14, 17, 23, 29 & 39), les standards TC260 et les Mesures d\'audit CAC entrées en vigueur le 1er mai 2025 proscrivent le consentement groupé (« 一揽子同意 ») et les interfaces trompeuses (欺骗性界面设计). Tout traceur non essentiel, partage tiers ou transfert hors Chine exige un consentement explicite et séparé (单独同意) rédigé en chinois simplifié.',
    keyArticles: [
      'PIPL Art. 14 & 17 — Consentement volontaire, explicite & notice complète',
      'PIPL Art. 23, 29 & 39 — Consentement séparé (单独同意) & transferts hors Chine',
      'CAC Audit Measures (1er mai 2025) — Contrôle des bannières, SDK & preuves',
      'TC260 & MIIT — Interdiction des dark patterns & consent walls'
    ],
    uxCriteria: [
      {
        id: 'ux_cn_separate',
        label: 'Consentement séparé (单独同意) sans regroupement',
        shortLabel: 'Consentement séparé',
        shortLabelEn: 'Separate consent',
        ref: 'PIPL Art. 29 / 39',
        desc: 'Choix dissociés pour cookies analytiques, publicité ciblée et partages tiers (pas de « 一揽子同意 »).',
        recommendation: 'Dissocier le consentement en cases indépendantes (« 单独同意 ») pour l\'analytics, le ciblage publicitaire et le partage tiers / transfert hors Chine (PIPL Art. 29/39).'
      },
      {
        id: 'ux_cn_preblock',
        label: 'Blocage préalable & zéro case pré-cochée',
        shortLabel: 'Blocage préalable',
        shortLabelEn: 'Prior blocking',
        ref: 'PIPL Art. 14 / TC260',
        desc: 'Aucun traceur marketing ou SDK non essentiel chargé avant action explicite ; cases décochées par défaut.',
        recommendation: 'Bloquer tous les traceurs marketing et SDK tiers au chargement de la page `.cn` et laisser les options facultatives décochées par défaut.'
      },
      {
        id: 'ux_cn_nowall',
        label: 'Accès libre sans consent wall bloquant',
        shortLabel: 'Sans consent wall',
        shortLabelEn: 'No consent wall',
        ref: 'CAC / MIIT',
        desc: 'Le refus des traceurs non essentiels n\'empêche pas la consultation de la boutique chinoise (.cn).',
        recommendation: 'Assurer l\'accès intégral aux pages produits et services essentiels même si l\'utilisateur refuse tous les cookies non essentiels (CAC / MIIT).'
      },
      {
        id: 'ux_cn_parity',
        label: 'Absence de dark patterns (欺骗性界面设计)',
        shortLabel: 'Équilibre visuel',
        shortLabelEn: 'No dark patterns',
        ref: 'CAC / TC260',
        desc: 'Boutons Accepter et Refuser/Gérer équilibrés sans labyrinthe de sous-menus pour l\'opt-out.',
        recommendation: 'Afficher « 全部接受 » et « 全部拒绝 / 仅必要Cookie » au même niveau visuel sans enfouir le refus dans des sous-menus (standards TC260).'
      },
      {
        id: 'ux_cn_withdraw',
        label: 'Retrait du consentement simple & permanent',
        shortLabel: 'Retrait facile',
        shortLabelEn: 'Easy withdrawal',
        ref: 'PIPL Art. 15',
        desc: 'Lien persistant en pied de page (« Cookie设置 ») permettant de retirer son accord facilement.',
        recommendation: 'Rendre accessible en permanence un lien « Cookie设置 » en pied de page permettant le retrait du consentement en 1 clic (PIPL Art. 15).'
      }
    ],
    wordingCriteria: [
      {
        id: 'wd_cn_zh',
        label: 'Chinois simplifié intégral & clair (简体中文)',
        shortLabel: 'Chinois simplifié',
        shortLabelEn: 'Simplified Chinese',
        ref: 'PIPL Art. 17',
        desc: 'Bannière, boutons et centre de préférences 100 % en chinois simplifié naturel sans blocs anglais.',
        recommendation: 'Traduire intégralement en chinois simplifié (简体中文) l\'ensemble de la bannière, des boutons et des descriptions de catégories au niveau 2.'
      },
      {
        id: 'wd_cn_art17',
        label: 'Mentions obligatoires Art. 17 (entité, finalités, durée)',
        shortLabel: 'Mentions Art. 17',
        shortLabelEn: 'Art. 17 disclosures',
        ref: 'PIPL Art. 17',
        desc: 'Identification de l\'entité chinoise responsable, finalités précises, catégories collectées et durées.',
        recommendation: 'Indiquer clairement le nom légal de l\'entité locale en Chine, les catégories de données, finalités et durées de conservation conformément à PIPL Art. 17.'
      },
      {
        id: 'wd_cn_cbdt',
        label: 'Transparence tiers, SDK & transferts hors Chine',
        shortLabel: 'Tiers & transferts CN',
        shortLabelEn: 'CBDT & SDK notice',
        ref: 'PIPL Art. 23 & 39',
        desc: 'Explication claire du partage avec des tiers locaux et des éventuels transferts transfrontaliers.',
        recommendation: 'Ajouter une notice dédiée détaillant les SDK/destinataires tiers et les transferts de données hors Chine continentale (PIPL Art. 23 & 39).'
      },
      {
        id: 'wd_cn_algo',
        label: 'Information ciblage / personnalisation (Art. 24)',
        shortLabel: 'Ciblage Art. 24',
        shortLabelEn: 'Targeting Art. 24',
        ref: 'PIPL Art. 24',
        desc: 'Mention explicite du profilage commercial et de la possibilité d\'une navigation non ciblée.',
        recommendation: 'Informer explicitement sur les recommandations personnalisées et offrir une option claire de navigation sans ciblage (PIPL Art. 24).'
      },
      {
        id: 'wd_cn_rights',
        label: 'Rappel des droits PIPL & contact conformité',
        shortLabel: 'Droits PIPL',
        shortLabelEn: 'PIPL rights',
        ref: 'PIPL Art. 44 / CAC 2025',
        desc: 'Droits d\'accès, suppression, retrait et contact DPO/entité Chine accessibles depuis la notice.',
        recommendation: 'Rappeler les droits PIPL (accès, rectification, suppression, retrait) et afficher le canal de contact conformité prêt pour un audit CAC (Mesures mai 2025).'
      }
    ]
  }
};

window.CMP_REGULATION_ORDER = ['GDPR', 'CPRA', 'APPI', 'PIPA', 'LGPD', 'PIPL'];
