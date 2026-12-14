/* ==========================================================================
   CMP Luxury Observatory — Top 10 Global Luxury E-Commerce Maisons
   Exact country-localized URLs & criterion-level audit matrix across 5 laws
   Scoring per criterion: 0 = Non conforme | 5 = Faible | 10 = Partiel | 15 = Bon | 20 = Exemplaire
   5 UX criteria -> 0..100 | 5 Wording criteria -> 0..100
   ========================================================================== */

window.CMP_SCORE_LEVELS = [
  { value: 0, label: 'Non conforme', short: '0', tone: 'danger' },
  { value: 5, label: 'Faible', short: '5', tone: 'danger' },
  { value: 10, label: 'Partiel', short: '10', tone: 'warn' },
  { value: 15, label: 'Bon', short: '15', tone: 'good' },
  { value: 20, label: 'Exemplaire', short: '20', tone: 'success' }
];

window.CMP_BRANDS = [
  {
    id: 'vca',
    name: 'Van Cleef & Arpels',
    shortName: 'Van Cleef & Arpels',
    monogram: 'VCA',
    group: 'Richemont',
    sector: 'Haute Joaillerie & Horlogerie',
    featured: true,
    cmp: 'OneTrust',
    brandColor: '#B5945B',
    urls: {
      GDPR: 'https://www.vancleefarpels.com/fr/fr/home.html',
      CPRA: 'https://www.vancleefarpels.com/us/en/home.html',
      APPI: 'https://www.vancleefarpels.com/jp/ja/home.html',
      PIPA: 'https://www.vancleefarpels.com/kr/ko/home.html',
      LGPD: 'https://www.vancleefarpels.com/br/pt/home.html'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 20], // 95
        wording: [20, 20, 15, 15, 20], // 90
        keyFinding: 'Parité boutons exemplaire dès le 1er niveau ; liste des tiers détaillée uniquement au niveau 2.',
        bannerMock: {
          position: 'Modale basse épurée (FR)',
          text: 'Van Cleef & Arpels utilise des cookies pour assurer le bon fonctionnement du site, mesurer son audience et personnaliser votre expérience.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres des cookies',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [15, 20, 20, 15, 15], // 85
        wording: [20, 20, 10, 20, 15], // 85
        keyFinding: 'Lien « Your Privacy Choices » & signal GPC actifs ; explication GPC dans la bannière perfectible.',
        bannerMock: {
          position: 'Bandeau inférieur + lien footer CPPA (US)',
          text: 'We use cookies to enhance site navigation, analyze usage, and assist in our marketing efforts. California residents may opt out of the sale or sharing of personal information.',
          primaryCta: 'Accept All Cookies',
          secondaryCta: 'Reject Non-Essential',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'slight-bias'
        }
      },
      APPI: {
        ux: [15, 15, 20, 15, 15], // 80
        wording: [15, 10, 15, 20, 15], // 75
        keyFinding: 'Japonais soigné et contrôle granulaire propre ; notice TBA 外部送信 accessible via la politique dédiée.',
        bannerMock: {
          position: 'Bandeau inférieur localisé (JP)',
          text: 'ヴァン クリーフ＆アーペルは、サイトの利便性向上、利用状況の分析、パーソナライズされたコンテンツ提供のためCookieを使用しています。',
          primaryCta: 'すべて同意する',
          secondaryCta: '必須のみ許可',
          tertiaryCta: 'Cookie設定',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [15, 20, 20, 15, 15], // 85
        wording: [15, 15, 10, 20, 15], // 75
        keyFinding: 'Conformité visuelle solide en Corée ; détail des rôles éditeur/régies (행태정보) à enrichir au N1.',
        bannerMock: {
          position: 'Bandeau inférieur localisé (KR)',
          text: '반클리프 아펠은 웹사이트 기능 제공, 방문 분석 및 맞춤형 서비스 제공을 위해 쿠키 및 행태정보를 사용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '필수 쿠키만 허용',
          tertiaryCta: '쿠키 설정',
          visualParity: 'equal'
        }
      },
      LGPD: {
        ux: [20, 20, 15, 15, 15], // 85
        wording: [20, 20, 15, 10, 15], // 80
        keyFinding: 'Bannière PT-BR alignée ANPD avec rejet en 1 clic ; lien direct vers l\'Encarregado (DPO) à remonter.',
        bannerMock: {
          position: 'Bandeau inférieur localisé (BR)',
          text: 'A Van Cleef & Arpels utiliza cookies para garantir o funcionamento do site, analisar o tráfego e personalizar sua experiência conforme a LGPD.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Configurar cookies',
          visualParity: 'equal'
        }
      }
    }
  },

  {
    id: 'hermes',
    name: 'Hermès',
    shortName: 'Hermès',
    monogram: 'H',
    group: 'Indépendant',
    sector: 'Maroquinerie, Mode & Maison',
    featured: false,
    cmp: 'Didomi',
    brandColor: '#C45B24',
    urls: {
      GDPR: 'https://www.hermes.com/fr/fr/',
      CPRA: 'https://www.hermes.com/us/en/',
      APPI: 'https://www.hermes.com/jp/ja/',
      PIPA: 'https://www.hermes.com/kr/ko/',
      LGPD: 'https://www.hermes.com/br/pt/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 20, 20], // 100
        wording: [20, 20, 20, 20, 20], // 100
        keyFinding: 'Référence absolue du marché FR sous Didomi : parité parfaite, ton neutre et transparence partenaires complète.',
        bannerMock: {
          position: 'Modale centrée Didomi (FR)',
          text: 'Hermès et ses partenaires utilisent des cookies afin de mesurer l\'audience, personnaliser votre navigation et proposer des contenus adaptés.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Continuer sans accepter',
          tertiaryCta: 'Paramétrer',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [20, 20, 20, 15, 20], // 95
        wording: [20, 20, 20, 15, 15], // 90
        keyFinding: 'Parcours opt-out symétrique et signal GPC honoré automatiquement ; mention Sensitive PI synthétique.',
        bannerMock: {
          position: 'Bandeau inférieur Didomi (US)',
          text: 'Hermès uses cookies for analytics and targeted advertising. We honor Global Privacy Control (GPC) browser opt-out signals.',
          primaryCta: 'Accept All',
          secondaryCta: 'Reject All',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'equal'
        }
      },
      APPI: {
        ux: [20, 20, 20, 15, 15], // 90
        wording: [20, 20, 15, 20, 15], // 90
        keyFinding: 'Excellente localisation japonaise avec accès direct à la liste des destinataires externes (TBA).',
        bannerMock: {
          position: 'Modale Didomi (JP)',
          text: 'エルメスは、サイト機能、アクセス解析および広告配信のためにCookie（個人関連情報を含む）を使用します。外部送信先の詳細は設定から確認できます。',
          primaryCta: 'すべて同意',
          secondaryCta: '同意せずに続行',
          tertiaryCta: '詳細設定',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [20, 20, 20, 15, 15], // 90
        wording: [20, 20, 15, 20, 15], // 90
        keyFinding: 'Consentement séparé exemplaire en Corée ; documentation des données comportementales très claire.',
        bannerMock: {
          position: 'Modale Didomi (KR)',
          text: '에르메스는 맞춤형 광고 및 서비스 개선을 위해 쿠키와 온라인 행태정보를 수집합니다. 동의를 거부할 권리가 있습니다.',
          primaryCta: '모두 수락',
          secondaryCta: '모두 거부',
          tertiaryCta: '설정 관리',
          visualParity: 'slight-bias'
        }
      },
      LGPD: {
        ux: [20, 20, 20, 20, 20], // 100
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Référence Brésil : « Rejeitar tudo » au 1er niveau, portugais natif et transparence ANPD quasi totale.',
        bannerMock: {
          position: 'Modale Didomi (BR)',
          text: 'A Hermès utiliza cookies essenciais, analíticos e de publicidade. Você pode aceitar, rejeitar ou personalizar suas preferências a qualquer momento.',
          primaryCta: 'Aceitar tudo',
          secondaryCta: 'Rejeitar tudo',
          tertiaryCta: 'Personalizar',
          visualParity: 'equal'
        }
      }
    }
  },

  {
    id: 'louis-vuitton',
    name: 'Louis Vuitton',
    shortName: 'Louis Vuitton',
    monogram: 'LV',
    group: 'LVMH',
    sector: 'Maroquinerie, Mode & Joaillerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#6E4B2A',
    urls: {
      GDPR: 'https://fr.louisvuitton.com/fra-fr/homepage',
      CPRA: 'https://us.louisvuitton.com/eng-us/homepage',
      APPI: 'https://jp.louisvuitton.com/jpn-jp/homepage',
      PIPA: 'https://kr.louisvuitton.com/kor-kr/homepage',
      LGPD: 'https://br.louisvuitton.com/por-br/homepage'
    },
    audits: {
      GDPR: {
        ux: [10, 20, 20, 15, 15], // 80
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Wording juridique remarquable ; léger biais visuel entre « Tout accepter » plein et « Tout refuser » contour.',
        bannerMock: {
          position: 'Bandeau inférieur OneTrust (FR)',
          text: 'Louis Vuitton utilise des cookies pour améliorer votre navigation, analyser le trafic et vous proposer des offres personnalisées.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Personnaliser',
          visualParity: 'slight-bias'
        }
      },
      CPRA: {
        ux: [10, 20, 15, 10, 15], // 70
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Notice at Collection & GPC très bien rédigés ; l\'opt-out visuel demande un clic supplémentaire en modale.',
        bannerMock: {
          position: 'Bandeau OneTrust (US)',
          text: 'By clicking "Accept All", you agree to cookies for site navigation, analytics, and personalized ads. Manage preferences or exercise your California opt-out rights below.',
          primaryCta: 'Accept All',
          secondaryCta: 'Do Not Sell or Share',
          tertiaryCta: 'Cookie Settings',
          visualParity: 'slight-bias'
        }
      },
      APPI: {
        ux: [15, 15, 10, 15, 15], // 70
        wording: [20, 20, 15, 20, 10], // 85
        keyFinding: 'Bonne documentation APPI/TBA au Japon ; hiérarchie visuelle orientée vers le bouton d\'acceptation.',
        bannerMock: {
          position: 'Bandeau OneTrust (JP)',
          text: 'ルイ･ヴィトンでは、最適な体験提供、アクセス解析、パーソナライズ広告のためCookie（外部送信含む）を使用しています。',
          primaryCta: 'すべて承諾する',
          secondaryCta: 'すべて拒否する',
          tertiaryCta: 'Cookie設定',
          visualParity: 'slight-bias'
        }
      },
      PIPA: {
        ux: [15, 20, 20, 15, 10], // 80
        wording: [20, 20, 15, 20, 10], // 85
        keyFinding: 'Intégration KR mature : opt-in comportemental strict et documentation coréenne complète.',
        bannerMock: {
          position: 'Bandeau OneTrust (KR)',
          text: '루이 비통은 웹사이트 기능, 트래픽 분석 및 맞춤형 광고를 위해 쿠키 및 행태정보를 사용합니다.',
          primaryCta: '모두 허용',
          secondaryCta: '모두 거부',
          tertiaryCta: '쿠키 설정',
          visualParity: 'slight-bias'
        }
      },
      LGPD: {
        ux: [10, 15, 20, 15, 15], // 75
        wording: [20, 20, 20, 15, 15], // 90
        keyFinding: 'Traduction PT-BR complète et rejet accessible ; contraste accentué sur « Aceitar todos ».',
        bannerMock: {
          position: 'Bandeau OneTrust (BR)',
          text: 'A Louis Vuitton utiliza cookies para melhorar a navegação, analisar o uso do site e auxiliar em nossos esforços de marketing.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Configurações de cookies',
          visualParity: 'slight-bias'
        }
      }
    }
  },

  {
    id: 'chanel',
    name: 'Chanel',
    shortName: 'Chanel',
    monogram: 'CC',
    group: 'Indépendant',
    sector: 'Haute Couture, Beauté & Joaillerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#1A1A1A',
    urls: {
      GDPR: 'https://www.chanel.com/fr/',
      CPRA: 'https://www.chanel.com/us/',
      APPI: 'https://www.chanel.com/jp/',
      PIPA: 'https://www.chanel.com/kr/',
      LGPD: 'https://www.chanel.com/br/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 20], // 95
        wording: [15, 20, 10, 15, 15], // 75
        keyFinding: 'UX monochrome ultra-équilibrée (noir/blanc strict) ; description des finalités au N1 un peu lapidaire.',
        bannerMock: {
          position: 'Panneau bas OneTrust (FR)',
          text: 'CHANEL utilise des cookies afin d\'assurer le fonctionnement du site, mesurer l\'audience et personnaliser les contenus proposés.',
          primaryCta: 'ACCEPTER TOUS LES COOKIES',
          secondaryCta: 'REFUSER TOUS LES COOKIES',
          tertiaryCta: 'PARAMÈTRES DES COOKIES',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [20, 20, 10, 20, 15], // 85
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Design très propre et symétrique ; confirmation visuelle du signal GPC peu explicite dans l\'UI.',
        bannerMock: {
          position: 'Bandeau minimaliste (US)',
          text: 'CHANEL uses cookies to enhance your browsing experience and provide tailored advertising. Review your California privacy rights below.',
          primaryCta: 'ACCEPT ALL',
          secondaryCta: 'REJECT ALL',
          tertiaryCta: 'YOUR PRIVACY CHOICES',
          visualParity: 'equal'
        }
      },
      APPI: {
        ux: [15, 10, 20, 15, 15], // 75
        wording: [10, 10, 10, 15, 15], // 60
        keyFinding: 'Interface japonaise épurée mais transparence TBA (destinataires externes) peu visible au 1er niveau.',
        bannerMock: {
          position: 'Bandeau minimaliste (JP)',
          text: 'シャネルは、快適なブラウジング体験とコンテンツ最適化のためにCookieを使用しています。',
          primaryCta: 'すべて同意',
          secondaryCta: '拒否する',
          tertiaryCta: '設定',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [15, 15, 20, 15, 15], // 80
        wording: [10, 10, 10, 15, 15], // 60
        keyFinding: 'Parcours propre sans dark pattern mais mentions PIPA 2024–2026 sur les 행태정보 trop génériques.',
        bannerMock: {
          position: 'Bandeau minimaliste (KR)',
          text: '샤넬은 웹사이트 성능 향상 및 맞춤형 경험 제공을 위해 쿠키를 사용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '모두 거부',
          tertiaryCta: '쿠키 설정',
          visualParity: 'equal'
        }
      },
      LGPD: {
        ux: [20, 20, 15, 15, 15], // 85
        wording: [15, 15, 10, 10, 15], // 65
        keyFinding: 'Boutons très équilibrés au Brésil ; détails granulaires des finalités et DPO renvoyés hors bannière.',
        bannerMock: {
          position: 'Bandeau minimaliste (BR)',
          text: 'A CHANEL utiliza cookies para otimizar sua navegação e personalizar conteúdos de acordo com suas preferências.',
          primaryCta: 'ACEITAR TODOS',
          secondaryCta: 'REJEITAR TODOS',
          tertiaryCta: 'CONFIGURAÇÕES',
          visualParity: 'equal'
        }
      }
    }
  },

  {
    id: 'dior',
    name: 'Dior',
    shortName: 'Dior',
    monogram: 'CD',
    group: 'LVMH',
    sector: 'Couture, Parfums & Joaillerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#4A4E69',
    urls: {
      GDPR: 'https://www.dior.com/fr_fr',
      CPRA: 'https://www.dior.com/en_us',
      APPI: 'https://www.dior.com/ja_jp',
      PIPA: 'https://www.dior.com/ko_kr',
      LGPD: 'https://www.dior.com/pt_br'
    },
    audits: {
      GDPR: {
        ux: [5, 15, 15, 15, 10], // 60
        wording: [15, 20, 20, 15, 15], // 85
        keyFinding: 'Textes juridiques solides mais refus présenté en lien texte discret face au bouton noir « Tout accepter ».',
        bannerMock: {
          position: 'Modale basse Dior (FR)',
          text: 'Christian Dior Couture utilise des cookies pour personnaliser votre expérience, mesurer l\'audience et proposer des contenus ciblés.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Continuer sans accepter',
          tertiaryCta: 'Paramétrer mes choix',
          visualParity: 'asymmetric'
        }
      },
      CPRA: {
        ux: [5, 15, 10, 10, 15], // 55
        wording: [20, 15, 10, 15, 20], // 80
        keyFinding: 'Mention « Sell or Share » conforme ; friction asymétrique pour désactiver le ciblage sur la couche US.',
        bannerMock: {
          position: 'Bandeau Dior (US)',
          text: 'Dior uses cookies for site performance, analytics, and personalized advertising. Click Your Privacy Choices to opt out of targeted ads.',
          primaryCta: 'Accept All Cookies',
          secondaryCta: 'Manage Settings',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'asymmetric'
        }
      },
      APPI: {
        ux: [10, 10, 10, 15, 10], // 55
        wording: [15, 20, 10, 15, 15], // 75
        keyFinding: 'Notice TBA bien documentée sur /ja_jp mais forte asymétrie visuelle sur le bandeau d\'entrée.',
        bannerMock: {
          position: 'Bandeau Dior (JP)',
          text: 'ディオールは、利便性向上およびターゲティング広告のためCookieを使用します。外部送信に関する詳細はプライバシーポリシーをご確認ください。',
          primaryCta: 'すべて同意する',
          secondaryCta: '設定を管理',
          tertiaryCta: '外部送信について',
          visualParity: 'asymmetric'
        }
      },
      PIPA: {
        ux: [10, 15, 15, 5, 10], // 55
        wording: [20, 15, 15, 15, 15], // 80
        keyFinding: 'Divulgation coréenne rigoureuse (행태정보 & durées) mais refus relégué dans le centre de préférences.',
        bannerMock: {
          position: 'Bandeau Dior (KR)',
          text: '디올은 웹사이트 이용 분석 및 맞춤형 광고 제공을 위해 쿠키 및 행태정보를 활용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '쿠키 설정',
          tertiaryCta: '개인정보처리방침',
          visualParity: 'asymmetric'
        }
      },
      LGPD: {
        ux: [5, 10, 15, 15, 10], // 55
        wording: [20, 15, 20, 15, 10], // 80
        keyFinding: 'Textes PT-BR précis ; absence d\'un bouton « Rejeitar tudo » de même poids visuel au 1er niveau.',
        bannerMock: {
          position: 'Bandeau Dior (BR)',
          text: 'A Dior utiliza cookies para personalizar sua experiência e exibir anúncios relevantes conforme a Política de Privacidade.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Configurar preferências',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      }
    }
  },

  {
    id: 'cartier',
    name: 'Cartier',
    shortName: 'Cartier',
    monogram: 'Ca',
    group: 'Richemont',
    sector: 'Joaillerie & Haute Horlogerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#8B1E24',
    urls: {
      GDPR: 'https://www.cartier.com/fr-fr/',
      CPRA: 'https://www.cartier.com/en-us/',
      APPI: 'https://www.cartier.com/ja-jp/',
      PIPA: 'https://www.cartier.com/ko-kr/',
      LGPD: 'https://www.cartier.com.br/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 15, 20, 15], // 90
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Socle Richemont OneTrust solide : parité CTA respectée et rédaction juridique française limpide.',
        bannerMock: {
          position: 'Modale basse Cartier (FR)',
          text: 'Cartier utilise des cookies pour faire fonctionner le site, analyser son audience et personnaliser nos recommandations.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres des cookies',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [20, 15, 15, 15, 15], // 80
        wording: [15, 15, 15, 15, 15], // 75
        keyFinding: 'Bonne implémentation CPRA + GPC ; microcopie du niveau 2 légèrement juridique.',
        bannerMock: {
          position: 'Bandeau Cartier (US)',
          text: 'Cartier uses cookies to improve performance and personalize ads. Global Privacy Control signals are automatically respected.',
          primaryCta: 'Accept All',
          secondaryCta: 'Reject All',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'equal'
        }
      },
      APPI: {
        ux: [15, 15, 20, 15, 15], // 80
        wording: [15, 15, 15, 20, 15], // 80
        keyFinding: 'Boutons japonais équilibrés et mention PRI/transferts présente ; liste TBA complète en sous-page.',
        bannerMock: {
          position: 'Bandeau Cartier (JP)',
          text: 'カルティエは、サイトの最適化およびパーソナライズ広告のためCookie（個人関連情報）を利用します。',
          primaryCta: 'すべて同意',
          secondaryCta: 'すべて拒否',
          tertiaryCta: 'Cookie設定',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [15, 20, 15, 15, 10], // 75
        wording: [15, 15, 15, 10, 15], // 70
        keyFinding: 'Conformité PIPA maîtrisée ; quelques intitulés de catégories tiers au niveau 2 subsistent en anglais.',
        bannerMock: {
          position: 'Bandeau Cartier (KR)',
          text: '까르띠에는 사이트 운영, 방문 분석 및 맞춤형 광고를 위해 쿠키와 행태정보를 수집합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '모두 거부',
          tertiaryCta: '설정 변경',
          visualParity: 'slight-bias'
        }
      },
      LGPD: {
        ux: [20, 20, 15, 15, 20], // 90
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Domaine dédié cartier.com.br très bien localisé ANPD ; contact DPO accessible en 2e niveau.',
        bannerMock: {
          position: 'Bandeau cartier.com.br',
          text: 'A Cartier utiliza cookies para funcionamento do site, análise de desempenho e publicidade personalizada.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Preferências de cookies',
          visualParity: 'equal'
        }
      }
    }
  },

  {
    id: 'gucci',
    name: 'Gucci',
    shortName: 'Gucci',
    monogram: 'GG',
    group: 'Kering',
    sector: 'Mode, Maroquinerie & Joaillerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#1E5631',
    urls: {
      GDPR: 'https://www.gucci.com/fr/fr/',
      CPRA: 'https://www.gucci.com/us/en/',
      APPI: 'https://www.gucci.com/jp/ja/',
      PIPA: 'https://www.gucci.com/kr/ko/',
      LGPD: 'https://www.gucci.com/br/pt/'
    },
    audits: {
      GDPR: {
        ux: [10, 15, 20, 10, 15], // 70
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Refus direct présent mais contraste en faveur d\'Accepter et lien de révocation discret en footer.',
        bannerMock: {
          position: 'Bandeau inférieur Gucci (FR)',
          text: 'Gucci utilise des cookies techniques et de profilage pour personnaliser votre expérience et vous envoyer des offres ciblées.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres',
          visualParity: 'slight-bias'
        }
      },
      CPRA: {
        ux: [5, 15, 10, 10, 10], // 50
        wording: [15, 15, 5, 10, 15], // 60
        keyFinding: 'Lien « Your Privacy Choices » présent ; plusieurs clics requis pour l\'opt-out complet (risque CPPA §7004).',
        bannerMock: {
          position: 'Bandeau Gucci (US)',
          text: 'Gucci uses cookies and tracking technologies to enhance your experience and serve targeted ads.',
          primaryCta: 'Accept All',
          secondaryCta: 'Cookie Settings',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'asymmetric'
        }
      },
      APPI: {
        ux: [10, 5, 10, 10, 15], // 50
        wording: [5, 10, 10, 10, 15], // 50
        keyFinding: 'Bandeau JP informatif léger sans opt-in granulaire immédiat ni accès direct à la table TBA.',
        bannerMock: {
          position: 'Bandeau léger Gucci (JP)',
          text: 'グッチはサイト体験向上のためCookieを使用しています。設定から変更が可能です。',
          primaryCta: 'すべて同意',
          secondaryCta: '設定',
          tertiaryCta: 'プライバシーポリシー',
          visualParity: 'asymmetric'
        }
      },
      PIPA: {
        ux: [10, 10, 15, 5, 10], // 50
        wording: [10, 10, 5, 15, 10], // 50
        keyFinding: 'Exposition au barème PIPA sept. 2026 : refus en 2 clics et explication 행태정보 trop succincte.',
        bannerMock: {
          position: 'Bandeau Gucci (KR)',
          text: '구찌는 서비스 제공과 맞춤형 마케팅을 위해 쿠키를 사용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '쿠키 설정',
          tertiaryCta: '자세히 보기',
          visualParity: 'asymmetric'
        }
      },
      LGPD: {
        ux: [5, 10, 15, 10, 15], // 55
        wording: [10, 15, 10, 10, 15], // 60
        keyFinding: 'Libellés anglais résiduels dans le centre de préférences BR et absence de « Rejeitar tudo » au N1.',
        bannerMock: {
          position: 'Bandeau Gucci (BR)',
          text: 'A Gucci usa cookies técnicos e de marketing para personalizar sua experiência de navegação.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Gerenciar preferências',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      }
    }
  },

  {
    id: 'prada',
    name: 'Prada',
    shortName: 'Prada',
    monogram: 'PR',
    group: 'Indépendant',
    sector: 'Mode, Maroquinerie & Accessoires',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#2B2D42',
    urls: {
      GDPR: 'https://www.prada.com/fr/fr.html',
      CPRA: 'https://www.prada.com/us/en.html',
      APPI: 'https://www.prada.com/jp/ja.html',
      PIPA: 'https://www.prada.com/kr/ko.html',
      LGPD: 'https://www.prada.com/br/pt.html'
    },
    audits: {
      GDPR: {
        ux: [5, 10, 15, 15, 10], // 55
        wording: [10, 15, 15, 10, 10], // 60
        keyFinding: 'Refus au 1er niveau relégué en lien discret en haut à droite (asymétrie visuelle ciblée par la CNIL).',
        bannerMock: {
          position: 'Bandeau bas Prada (FR)',
          text: 'Prada utilise des cookies techniques et de profilage pour personnaliser votre expérience sur prada.com.',
          primaryCta: 'Accepter tout',
          secondaryCta: 'Continuer sans accepter',
          tertiaryCta: 'Paramètres',
          visualParity: 'asymmetric'
        }
      },
      CPRA: {
        ux: [5, 10, 5, 10, 15], // 45
        wording: [10, 15, 5, 15, 10], // 55
        keyFinding: 'Parcours opt-out multi-étapes ; absence de badge de confirmation GPC visible sur le storefront US.',
        bannerMock: {
          position: 'Bandeau Prada (US)',
          text: 'We use cookies to improve your shopping experience and show personalized content.',
          primaryCta: 'Accept All',
          secondaryCta: 'Cookie Preferences',
          tertiaryCta: 'Privacy Policy',
          visualParity: 'asymmetric'
        }
      },
      APPI: {
        ux: [5, 5, 10, 15, 10], // 45
        wording: [5, 5, 10, 10, 10], // 40
        keyFinding: 'Couche APPI minimale : mentions PRI et TBA peu détaillées et sous-menus partiellement en anglais.',
        bannerMock: {
          position: 'Bandeau Prada (JP)',
          text: 'プラダは快適な閲覧体験のためにCookieを使用しています。',
          primaryCta: 'すべて同意',
          secondaryCta: '設定を変更',
          tertiaryCta: 'Cookieポリシー',
          visualParity: 'asymmetric'
        }
      },
      PIPA: {
        ux: [5, 10, 10, 5, 10], // 40
        wording: [5, 10, 5, 10, 10], // 40
        keyFinding: 'Écart critique sous PIPA sept. 2026 : opt-out enfoui, faibles mentions des tiers et traduction incomplète.',
        bannerMock: {
          position: 'Bandeau Prada (KR)',
          text: '프라다는 웹사이트 기능과 마케팅을 위해 쿠키를 사용합니다.',
          primaryCta: '동의',
          secondaryCta: '설정',
          tertiaryCta: '정책 보기',
          visualParity: 'asymmetric'
        }
      },
      LGPD: {
        ux: [5, 5, 10, 10, 10], // 40
        wording: [10, 5, 10, 5, 10], // 40
        keyFinding: 'Risque ANPD élevé : formulation proche du consentement implicite et rejet absent du 1er niveau.',
        bannerMock: {
          position: 'Bandeau Prada (BR)',
          text: 'Ao navegar no site da Prada, você aceita o uso de cookies para melhorar sua experiência.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Configurações',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      }
    }
  },

  {
    id: 'tiffany',
    name: 'Tiffany & Co.',
    shortName: 'Tiffany & Co.',
    monogram: 'T&C',
    group: 'LVMH',
    sector: 'Joaillerie & Horlogerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#0ABAB5',
    urls: {
      GDPR: 'https://www.tiffany.fr/',
      CPRA: 'https://www.tiffany.com/',
      APPI: 'https://www.tiffany.co.jp/',
      PIPA: 'https://www.tiffany.kr/',
      LGPD: 'https://www.tiffany.com.br/'
    },
    audits: {
      GDPR: {
        ux: [15, 20, 15, 15, 15], // 80
        wording: [15, 15, 15, 10, 5], // 60
        keyFinding: 'UX propre sur tiffany.fr mais plusieurs descriptions de catégories au N2 restent en anglais US.',
        bannerMock: {
          position: 'Bandeau Tiffany (FR)',
          text: 'Tiffany & Co. utilise des cookies pour assurer le bon fonctionnement du site et personnaliser votre expérience.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres des cookies',
          visualParity: 'slight-bias'
        }
      },
      CPRA: {
        ux: [20, 20, 20, 20, 20], // 100
        wording: [20, 20, 20, 20, 20], // 100
        keyFinding: 'Référence CPRA sur son marché domestique US : icône CPPA, confirmation GPC claire et symétrie totale.',
        bannerMock: {
          position: 'Bandeau Tiffany.com (US)',
          text: 'Tiffany & Co. respects your privacy. We honor Global Privacy Control (GPC) signals and provide direct opt-out for the sale or sharing of personal information.',
          primaryCta: 'Accept All',
          secondaryCta: 'Reject Non-Essential',
          tertiaryCta: 'Your Privacy Choices',
          visualParity: 'equal'
        }
      },
      APPI: {
        ux: [20, 20, 20, 20, 15], // 95
        wording: [20, 20, 20, 20, 15], // 95
        keyFinding: 'Site tiffany.co.jp remarquablement adapté : transparence PRI + liste TBA dédiée et japonais irréprochable.',
        bannerMock: {
          position: 'Bandeau Tiffany.co.jp',
          text: 'ティファニーは、サイト機能、分析および広告配信のためにCookieを使用します。外部送信規律に基づく詳細は下記からご覧いただけます。',
          primaryCta: 'すべて同意する',
          secondaryCta: 'すべて拒否する',
          tertiaryCta: 'Cookie設定・外部送信',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [20, 15, 20, 15, 15], // 85
        wording: [20, 20, 15, 20, 15], // 90
        keyFinding: 'Domaine local tiffany.kr très solide ; accès au retrait rapide légèrement discret sur mobile.',
        bannerMock: {
          position: 'Bandeau Tiffany.kr',
          text: '티파니는 맞춤형 경험 제공 및 통계 분석을 위해 쿠키와 행태정보를 사용하며, 언제든지 거부할 수 있습니다.',
          primaryCta: '모두 허용',
          secondaryCta: '필수만 허용',
          tertiaryCta: '쿠키 설정',
          visualParity: 'equal'
        }
      },
      LGPD: {
        ux: [15, 10, 20, 15, 15], // 75
        wording: [15, 20, 15, 15, 10], // 75
        keyFinding: 'Domaine tiffany.com.br clair en portugais ; bouton de rejet direct accessible en un clic additionnel.',
        bannerMock: {
          position: 'Bandeau Tiffany.com.br',
          text: 'A Tiffany & Co. utiliza cookies para oferecer uma melhor experiência de navegação e anúncios personalizados.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Preferências de cookies',
          tertiaryCta: 'Política de Privacidade',
          visualParity: 'slight-bias'
        }
      }
    }
  },

  {
    id: 'ysl',
    name: 'Saint Laurent',
    shortName: 'Saint Laurent',
    monogram: 'YSL',
    group: 'Kering',
    sector: 'Mode & Maroquinerie',
    featured: false,
    cmp: 'OneTrust',
    brandColor: '#3D3B38',
    urls: {
      GDPR: 'https://www.ysl.com/fr-fr',
      CPRA: 'https://www.ysl.com/en-us',
      APPI: 'https://www.ysl.com/ja-jp',
      PIPA: 'https://www.ysl.com/ko-kr',
      LGPD: 'https://www.ysl.com/pt-br'
    },
    audits: {
      GDPR: {
        ux: [5, 10, 20, 15, 15], // 65
        wording: [10, 20, 15, 15, 15], // 75
        keyFinding: 'Esthétique minimaliste mais refus au 1er niveau moins visible que « ACCEPTER TOUT ».',
        bannerMock: {
          position: 'Bandeau YSL (FR)',
          text: 'Saint Laurent utilise des cookies pour améliorer les fonctionnalités du site et proposer des contenus personnalisés.',
          primaryCta: 'ACCEPTER TOUT',
          secondaryCta: 'PARAMÈTRES DES COOKIES',
          tertiaryCta: 'Continuer sans accepter',
          visualParity: 'asymmetric'
        }
      },
      CPRA: {
        ux: [5, 15, 10, 5, 10], // 45
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Lien « Your Privacy Choices » présent en footer ; parcours d\'opt-out plus long que l\'acceptation.',
        bannerMock: {
          position: 'Bandeau YSL (US)',
          text: 'Saint Laurent uses cookies for analytics and targeted advertising. Review Your Privacy Choices to manage opt-outs.',
          primaryCta: 'ACCEPT ALL',
          secondaryCta: 'COOKIE SETTINGS',
          tertiaryCta: 'YOUR PRIVACY CHOICES',
          visualParity: 'asymmetric'
        }
      },
      APPI: {
        ux: [10, 5, 10, 10, 15], // 50
        wording: [10, 10, 10, 15, 15], // 60
        keyFinding: 'Bandeau JP très succinct : pas de renvoi direct TBA ni détail des transferts PRI au 1er niveau.',
        bannerMock: {
          position: 'Bandeau YSL (JP)',
          text: 'サンローランはサイトの機能向上とマーケティングのためCookieを使用しています。',
          primaryCta: 'すべて同意',
          secondaryCta: 'Cookie設定',
          tertiaryCta: 'プライバシーポリシー',
          visualParity: 'asymmetric'
        }
      },
      PIPA: {
        ux: [5, 10, 15, 10, 5], // 45
        wording: [10, 10, 10, 10, 10], // 50
        keyFinding: 'Score PIPA fragile : centre de préférences partiellement non traduit et absence de refus direct N1.',
        bannerMock: {
          position: 'Bandeau YSL (KR)',
          text: '생 로랑은 사이트 성능 향상 및 맞춤형 광고를 위해 쿠키를 사용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '설정',
          tertiaryCta: '쿠키 정책',
          visualParity: 'asymmetric'
        }
      },
      LGPD: {
        ux: [5, 10, 15, 10, 10], // 50
        wording: [10, 15, 10, 10, 10], // 55
        keyFinding: 'Asymétrie UX sur /pt-br et sous-catégories techniques laissées en anglais dans OneTrust.',
        bannerMock: {
          position: 'Bandeau YSL (BR)',
          text: 'A Saint Laurent utiliza cookies para otimizar sua experiência e personalizar recomendações.',
          primaryCta: 'ACEITAR TODOS',
          secondaryCta: 'PREFERÊNCIAS',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      }
    }
  }
];


window.CMP_FINDINGS_EN = {
  vca: {
    GDPR: 'Exemplary Layer-1 button parity; full third-party vendor list surfaced only on Layer 2.',
    CPRA: '"Your Privacy Choices" link & GPC signal active; GPC banner copy can be made clearer.',
    APPI: 'Polished Japanese copy and clean granular controls; TBA external transmission table linked via policy.',
    PIPA: 'Strong visual compliance in Korea; publisher vs. ad-network behavioral roles can be enriched on Layer 1.',
    LGPD: 'ANPD-aligned PT-BR banner with 1-click reject; direct DPO (Encarregado) link can be surfaced higher.'
  },
  hermes: {
    GDPR: 'Market benchmark in France on Didomi: strict button symmetry, neutral tone, and full vendor transparency.',
    CPRA: 'Symmetric opt-out flow with automated GPC recognition; Sensitive PI disclosure concise.',
    APPI: 'Strong Japanese localization with direct access to the TBA external data recipients list.',
    PIPA: 'Clean separate behavioral consent in Korea; clear Korean behavioral tracking disclosure.',
    LGPD: 'Brazil benchmark: Layer-1 "Rejeitar tudo", native Portuguese copy, and comprehensive ANPD transparency.'
  },
  'louis-vuitton': {
    GDPR: 'Strong legal wording; slight visual contrast bias between filled "Accept All" and outlined "Reject All".',
    CPRA: 'Thorough Notice at Collection & GPC handling; visual opt-out requires an extra click in modal.',
    APPI: 'Solid APPI/TBA documentation in Japan; visual hierarchy leans toward acceptance.',
    PIPA: 'Mature Korean setup: strict behavioral opt-in and comprehensive Korean privacy documentation.',
    LGPD: 'Complete PT-BR translation with Layer-1 reject; higher visual emphasis on "Aceitar todos".'
  },
  chanel: {
    GDPR: 'Ultra-balanced monochrome UX; Layer-1 purpose descriptions are slightly brief.',
    CPRA: 'Clean symmetric layout; visual confirmation of honored GPC signal is understated in the UI.',
    APPI: 'Minimalist Japanese interface, though TBA external recipients are not surfaced directly on Layer 1.',
    PIPA: 'Clean flow without dark patterns, but PIPA 2024–2026 behavioral data wording remains generic.',
    LGPD: 'Well-balanced buttons in Brazil; granular purpose details and DPO info remain outside the banner.'
  },
  dior: {
    GDPR: 'Solid legal copy, but refusal appears as a subtle text link beside a dark "Accept All" button.',
    CPRA: 'Compliant "Sell or Share" wording; asymmetric friction when opting out of targeted ads on US layer.',
    APPI: 'Well-documented TBA notice on /ja_jp, but strong visual asymmetry on the entry banner.',
    PIPA: 'Rigorous Korean behavioral disclosure, but refusal is buried inside the preference center.',
    LGPD: 'Accurate PT-BR copy; lacks an equal-weight "Rejeitar tudo" button on Layer 1.'
  },
  cartier: {
    GDPR: 'Strong Richemont OneTrust baseline: respected CTA parity and clear French legal wording.',
    CPRA: 'Solid CPRA + GPC implementation; Layer-2 microcopy is slightly legalistic.',
    APPI: 'Balanced Japanese buttons with PRI/cross-border notices; full TBA table on dedicated subpage.',
    PIPA: 'Strong PIPA compliance; a few third-party category labels on Layer 2 remain in English.',
    LGPD: 'Dedicated cartier.com.br domain well localized for ANPD; DPO contact reachable on Layer 2.'
  },
  gucci: {
    GDPR: 'Direct refusal available, but contrast favors Accept and footer revocation link is subtle.',
    CPRA: '"Your Privacy Choices" link present; multi-click opt-out path creates CPPA §7004 friction risk.',
    APPI: 'Lightweight JP notice banner without immediate granular opt-in or direct TBA table link.',
    PIPA: 'Exposed under Sept 2026 PIPA penalties: 2-click refusal and overly brief behavioral data wording.',
    LGPD: 'Residual English strings in BR preference center and no Layer-1 "Rejeitar tudo" button.'
  },
  prada: {
    GDPR: 'Layer-1 refusal placed as a discreet top-right link (visual asymmetry flagged by CNIL).',
    CPRA: 'Multi-step opt-out journey; no visible GPC honored confirmation badge on US storefront.',
    APPI: 'Minimal APPI layer: sparse PRI/TBA disclosures and sub-menus partially left in English.',
    PIPA: 'Critical gap under Sept 2026 PIPA: buried opt-out, sparse vendor disclosures, incomplete localization.',
    LGPD: 'High ANPD risk: wording implies consent via browsing and lacks Layer-1 reject button.'
  },
  tiffany: {
    GDPR: 'Clean UX on tiffany.fr, but several Layer-2 cookie category descriptions remain in US English.',
    CPRA: 'CPRA benchmark on its US home market: CPPA icon, explicit GPC confirmation, and full symmetry.',
    APPI: 'Highly localized tiffany.co.jp: clear PRI notice, dedicated TBA list, and natural Japanese copy.',
    PIPA: 'Strong local tiffany.kr domain; quick withdrawal control is slightly discreet on mobile.',
    LGPD: 'Clear Portuguese on tiffany.com.br; direct rejection requires one additional click.'
  },
  ysl: {
    GDPR: 'Minimalist styling, but Layer-1 refusal is noticeably less prominent than "ACCEPT ALL".',
    CPRA: '"Your Privacy Choices" link in footer; opt-out flow requires more steps than accepting.',
    APPI: 'Very brief JP banner: no direct TBA link or PRI third-party matching detail on Layer 1.',
    PIPA: 'Weak PIPA score: partially untranslated preference center and no Layer-1 direct reject.',
    LGPD: 'Visual asymmetry on /pt-br and technical sub-categories left in English inside OneTrust.'
  }
};
