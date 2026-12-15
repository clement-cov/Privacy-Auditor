/* ==========================================================================
   Privacy Auditor — Top 10 Global Luxury E-Commerce Maisons
   Exact country-localized URLs & fair, transparent criterion-level audits
   across 6 regulations: GDPR (FR), CPRA (US), APPI (JP), PIPA (KR), LGPD (BR), PIPL (CN)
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
      LGPD: 'https://www.vancleefarpels.com/br/pt/home.html',
      PIPL: 'https://www.vancleefarpels.cn/cn/zh/home.html'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 20], // 95
        wording: [20, 20, 15, 15, 20], // 90
        keyFinding: 'Parité boutons et refus en 1 clic exemplaires ; −5 pts car le lien de révocation est discret et la liste des tiers détaillée n\'apparaît qu\'au niveau 2.',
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
        keyFinding: 'Lien « Your Privacy Choices » et détection GPC en place ; −10 pts sur le wording car le traitement du signal GPC n\'est pas explicitement décrit dans le bandeau.',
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
        keyFinding: 'Japonais natif soigné et contrôles équilibrés ; −10 pts sur le détail TBA (外部送信) renvoyé dans une sous-page de la politique plutôt qu\'au 1er niveau.',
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
        keyFinding: 'UX coréenne propre sans cookie wall ; −10 pts sur le wording car la distinction éditeur / partenaires publicitaires (행태정보) reste synthétique au N1.',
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
        keyFinding: 'Bannière PT-BR alignée ANPD avec « Rejeitar todos » au 1er niveau ; −10 pts car les coordonnées de l\'Encarregado (DPO) ne sont accessibles qu\'en pied de politique.',
        bannerMock: {
          position: 'Bandeau inférieur localisé (BR)',
          text: 'A Van Cleef & Arpels utiliza cookies para garantir o funcionamento do site, analisar o tráfego e personalizar sua experiência conforme a LGPD.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Configurar cookies',
          visualParity: 'equal'
        }
      },
      PIPL: {
        ux: [15, 20, 20, 20, 15], // 90
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Domaine dédié vancleefarpels.cn en chinois simplifié complet, sans consent wall ni case pré-cochée ; légère marge sur le consentement séparé (单独同意) des transferts.',
        bannerMock: {
          position: 'Modale locale vancleefarpels.cn (CN)',
          text: '梵克雅宝使用Cookie及类似技术以保障网站运行、分析访问数据并提供个性化体验。您可分别管理各类授权或随时撤回同意。',
          primaryCta: '全部接受',
          secondaryCta: '仅保留必要Cookie',
          tertiaryCta: '管理Cookie偏好',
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
      LGPD: 'https://www.hermes.com/br/pt/',
      PIPL: 'https://www.hermes.cn/cn/zh/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 20, 20], // 100
        wording: [20, 20, 20, 20, 20], // 100
        keyFinding: 'Aucun écart relevé sur Didomi FR : symétrie visuelle totale au N1, zéro case pré-cochée, ton neutre et accès direct à la liste des partenaires.',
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
        keyFinding: 'Opt-out symétrique et signal GPC honoré automatiquement ; −5 pts sur la mention des données sensibles (Sensitive PI) traitée en lien externe.',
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
        keyFinding: 'Localisation japonaise exemplaire avec accès clair aux destinataires externes TBA ; −5 pts sur la visibilité des transferts hors Japon au N1.',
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
        keyFinding: 'Consentement comportemental séparé et coréen intégral ; −5 pts car le bouton d\'acceptation reste légèrement plus contrasté.',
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
        keyFinding: 'Parité parfaite « Aceitar tudo / Rejeitar tudo » au N1 et portugais natif ; −5 pts sur la visibilité directe du DPO (Encarregado) dans la bannière.',
        bannerMock: {
          position: 'Modale Didomi (BR)',
          text: 'A Hermès utiliza cookies essenciais, analíticos e de publicidade. Você pode aceitar, rejeitar ou personalizar suas preferências a qualquer momento.',
          primaryCta: 'Aceitar tudo',
          secondaryCta: 'Rejeitar tudo',
          tertiaryCta: 'Personalizar',
          visualParity: 'equal'
        }
      },
      PIPL: {
        ux: [20, 20, 20, 20, 15], // 95
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Intégration hermes.cn très aboutie : consentement séparé (单独同意), chinois simplifié limpide et mentions Art. 17 & transferts hors Chine complets.',
        bannerMock: {
          position: 'Modale Didomi hermes.cn (CN)',
          text: '爱马仕严格遵守《个人信息保护法》，在获得您的明确同意前不启用非必要Cookie。您可单独选择分析与个性化推荐权限。',
          primaryCta: '全部同意',
          secondaryCta: '拒绝非必要Cookie',
          tertiaryCta: '单独设置',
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
      LGPD: 'https://br.louisvuitton.com/por-br/homepage',
      PIPL: 'https://www.louisvuitton.cn/zhs-cn/homepage'
    },
    audits: {
      GDPR: {
        ux: [10, 20, 20, 15, 20], // 85
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Rédaction juridique solide et refus direct présent ; −10 pts en UX car « Tout accepter » (bouton plein) domine visuellement « Tout refuser » (contour).',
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
        ux: [10, 20, 15, 15, 15], // 75
        wording: [20, 20, 20, 15, 20], // 95
        keyFinding: 'Notice at Collection et mentions Sell/Share exemplaires ; −10 pts sur la symétrie de parcours car l\'opt-out complet demande un clic supplémentaire en modale.',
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
        keyFinding: 'Bonne transparence APPI & TBA au Japon ; −10 pts UX pour contraste favorable à l\'acceptation et −10 pts wording pour formulations un peu incitatives.',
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
        keyFinding: 'Opt-in comportemental et documentation coréenne complets ; −10 pts UX pour hiérarchie visuelle pro-acceptation et rappel du droit de refus discret.',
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
        keyFinding: 'Portugais natif irréprochable et finalités claires ; −10 pts UX sur le contraste asymétrique du bouton « Aceitar todos ».',
        bannerMock: {
          position: 'Bandeau OneTrust (BR)',
          text: 'A Louis Vuitton utiliza cookies para melhorar a navegação, analisar o uso do site e auxiliar em nossos esforços de marketing.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Configurações de cookies',
          visualParity: 'slight-bias'
        }
      },
      PIPL: {
        ux: [15, 20, 20, 10, 15], // 80
        wording: [20, 20, 20, 15, 15], // 90
        keyFinding: 'Boutique louisvuitton.cn très complète sur les mentions Art. 17 et transferts hors Chine ; −10 pts UX pour mise en avant visuelle du bouton « 全部接受 ».',
        bannerMock: {
          position: 'Bandeau OneTrust louisvuitton.cn (CN)',
          text: '路易威登使用Cookie用于网站运行、流量分析及个性化推荐。详细信息及跨境传输说明请参见隐私政策。',
          primaryCta: '全部接受',
          secondaryCta: '管理Cookie设置',
          tertiaryCta: '仅必要Cookie',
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
      LGPD: 'https://www.chanel.com/br/',
      PIPL: 'https://www.chanel.cn/cn/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 20], // 95
        wording: [15, 20, 10, 15, 15], // 75
        keyFinding: 'UX monochrome strictement symétrique (95) ; −10 pts wording car les finalités au 1er niveau restent très condensées.',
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
        keyFinding: 'Design symétrique sans dark pattern ; −10 pts UX & wording car la prise en compte du signal GPC n\'est pas affichée ni expliquée dans l\'interface.',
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
        keyFinding: 'Boutons japonais propres (UX 75) ; note wording (60) expliquée par l\'absence au N1 de mention PRI, liste TBA et transferts hors Japon.',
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
        keyFinding: 'Parcours sans biais visuel (UX 80) ; wording (60) pénalisé car les mentions PIPA 2024–2026 sur les 행태정보, durées et rôles régies restent trop succinctes.',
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
        keyFinding: 'Parité boutons exemplaire au Brésil (UX 85) ; −10 pts wording sur la granularité des finalités et la mention du DPO renvoyées hors bannière.',
        bannerMock: {
          position: 'Bandeau minimaliste (BR)',
          text: 'A CHANEL utiliza cookies para otimizar sua navegação e personalizar conteúdos de acordo com suas preferências.',
          primaryCta: 'ACEITAR TODOS',
          secondaryCta: 'REJEITAR TODOS',
          tertiaryCta: 'CONFIGURAÇÕES',
          visualParity: 'equal'
        }
      },
      PIPL: {
        ux: [15, 20, 20, 20, 15], // 90
        wording: [20, 15, 10, 10, 15], // 70
        keyFinding: 'Interface chanel.cn très équilibrée et chinois natif ; −10 pts wording sur la transparence des transferts hors Chine et du ciblage Art. 24 au 1er niveau.',
        bannerMock: {
          position: 'Bandeau minimaliste chanel.cn (CN)',
          text: '香奈儿使用Cookie以优化您的浏览体验并提供相关内容。您可以接受、拒绝或自定义偏好设置。',
          primaryCta: '全部接受',
          secondaryCta: '全部拒绝',
          tertiaryCta: 'Cookie设置',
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
      LGPD: 'https://www.dior.com/pt_br',
      PIPL: 'https://www.dior.cn/zh_cn'
    },
    audits: {
      GDPR: {
        ux: [10, 15, 20, 15, 15], // 75
        wording: [15, 20, 20, 15, 15], // 85
        keyFinding: 'Textes juridiques solides (85) et zéro case pré-cochée ; −10 pts UX car « Continuer sans accepter » est affiché en lien texte discret face au bouton noir.',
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
        ux: [10, 15, 10, 10, 15], // 60
        wording: [20, 15, 10, 15, 20], // 80
        keyFinding: 'Mentions « Sell or Share » conformes (80) ; UX à 60 car l\'opt-out demande plusieurs clics (« Manage Settings ») sans confirmation GPC visible.',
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
        ux: [10, 15, 10, 15, 15], // 65
        wording: [15, 20, 10, 15, 15], // 75
        keyFinding: 'Notice TBA bien documentée sur /ja_jp (75) ; −10 pts UX pour asymétrie visuelle entre « すべて同意 » et le lien de paramétrage.',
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
        ux: [10, 15, 20, 10, 10], // 65
        wording: [20, 15, 15, 15, 15], // 80
        keyFinding: 'Bonne divulgation coréenne des 행태정보 (80) ; UX limitée à 65 car le refus passe par le centre de préférences avec contraste pro-acceptation.',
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
        ux: [10, 10, 20, 15, 15], // 70
        wording: [20, 15, 20, 15, 10], // 80
        keyFinding: 'Textes PT-BR clairs (80) et blocage préalable respecté ; −20 pts UX cumulés sur l\'absence de bouton « Rejeitar tudo » au 1er niveau.',
        bannerMock: {
          position: 'Bandeau Dior (BR)',
          text: 'A Dior utiliza cookies para personalizar sua experiência e exibir anúncios relevantes conforme a Política de Privacidade.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Configurar preferências',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      },
      PIPL: {
        ux: [10, 15, 20, 10, 15], // 70
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Mentions Art. 17 complètes sur dior.cn (85) ; −20 pts UX car les choix de refus/paramétrage restent en retrait par rapport au bouton principal.',
        bannerMock: {
          position: 'Bandeau dior.cn (CN)',
          text: '迪奥使用Cookie以优化网站性能并提供个性化内容。点击“管理设置”可分别配置分析及营销授权。',
          primaryCta: '全部接受',
          secondaryCta: '管理设置',
          tertiaryCta: '隐私政策',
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
      LGPD: 'https://www.cartier.com.br/',
      PIPL: 'https://www.cartier.cn/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 15, 20, 15], // 90
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Socle Richemont OneTrust très propre (90/85) : parité CTA respectée ; légères marges sur la concision des finalités N1 et la fermeture neutre.',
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
        keyFinding: 'Parcours CPRA symétrique et GPC actif (80/75) ; microcopie du centre de préférences légèrement juridique.',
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
        keyFinding: 'Boutons japonais équilibrés et mention PRI présente (80/80) ; liste détaillée des transmissions TBA accessible en sous-page.',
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
        keyFinding: 'Conformité PIPA maîtrisée (75/70) ; −10 pts wording car quelques libellés de catégories tiers au N2 subsistent en anglais.',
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
        keyFinding: 'Domaine dédié cartier.com.br bien localisé ANPD (90/85) avec rejet N1 ; contact DPO renvoyé au niveau 2.',
        bannerMock: {
          position: 'Bandeau cartier.com.br',
          text: 'A Cartier utiliza cookies para funcionamento do site, análise de desempenho e publicidade personalizada.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Rejeitar todos',
          tertiaryCta: 'Preferências de cookies',
          visualParity: 'equal'
        }
      },
      PIPL: {
        ux: [15, 20, 20, 15, 15], // 85
        wording: [20, 15, 15, 15, 15], // 80
        keyFinding: 'Domaine cartier.cn conforme PIPL avec chinois simplifié clair et blocage préalable ; détail des transferts hors Chine synthétique au N1.',
        bannerMock: {
          position: 'Bandeau cartier.cn (CN)',
          text: '卡地亚使用Cookie以保障网站运行、分析使用情况并提供个性化服务。您可以自由选择接受或拒绝非必要Cookie。',
          primaryCta: '全部同意',
          secondaryCta: '全部拒绝',
          tertiaryCta: 'Cookie偏好',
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
      LGPD: 'https://www.gucci.com/br/pt/',
      PIPL: 'https://www.gucci.cn/zh/'
    },
    audits: {
      GDPR: {
        ux: [10, 15, 20, 10, 15], // 70
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Refus direct présent et zéro case pré-cochée ; −20 pts UX sur le contraste pro-Accepter et la discrétion du lien de révocation en footer.',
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
        ux: [10, 15, 10, 10, 15], // 60
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Lien « Your Privacy Choices » présent (Wording 70) ; UX à 60 car l\'opt-out demande plusieurs clics via Settings sans badge GPC visible.',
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
        ux: [10, 10, 15, 10, 15], // 60
        wording: [10, 10, 15, 15, 15], // 65
        keyFinding: 'Japonais propre et accès paramètres présent ; −20 pts sur l\'absence de lien direct vers la table TBA (外部送信) et de blocage PRI explicite au N1.',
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
        ux: [10, 15, 20, 10, 10], // 65
        wording: [10, 10, 10, 15, 15], // 60
        keyFinding: 'Pas de cookie wall et coréen lisible ; points déduits car le refus nécessite 2 clics et la description des 행태정보 reste trop générique au N1.',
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
        ux: [10, 10, 20, 10, 15], // 65
        wording: [10, 15, 15, 10, 15], // 65
        keyFinding: 'Blocage préalable respecté mais −20 pts UX sur l\'absence de « Rejeitar tudo » au 1er niveau et quelques libellés anglais résiduels au niveau 2.',
        bannerMock: {
          position: 'Bandeau Gucci (BR)',
          text: 'A Gucci usa cookies técnicos e de marketing para personalizar sua experiência de navegação.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Gerenciar preferências',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      },
      PIPL: {
        ux: [10, 15, 20, 10, 15], // 70
        wording: [20, 15, 10, 10, 15], // 70
        keyFinding: 'Chinois simplifié complet sur gucci.cn et accès libre sans consent wall ; −20 pts cumulés sur le consentement séparé et la transparence transferts hors Chine.',
        bannerMock: {
          position: 'Bandeau gucci.cn (CN)',
          text: '古驰使用Cookie以提升您的浏览体验并提供个性化内容，您可在Cookie设置中调整授权。',
          primaryCta: '全部接受',
          secondaryCta: 'Cookie设置',
          tertiaryCta: '隐私政策',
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
      LGPD: 'https://www.prada.com/br/pt.html',
      PIPL: 'https://www.prada.com/cn/zh.html'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 15], // 90
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Corrigé suite à vérification visuelle directe : boutons uniformes et parité respectée au 1er niveau (à confirmer par capture DOM complète).',
        bannerMock: {
          position: 'Bandeau Prada (FR)',
          text: 'Prada utilise des cookies techniques et de profilage pour personnaliser votre expérience sur prada.com.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [10, 15, 10, 10, 15], // 60
        wording: [15, 15, 10, 15, 10], // 65
        keyFinding: 'Politique US et lien footer conformes, mais parcours opt-out en plusieurs clics (−10 symétrie) et absence d\'indicateur GPC visible (−10).',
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
        ux: [10, 10, 10, 15, 15], // 60
        wording: [10, 10, 10, 15, 15], // 60
        keyFinding: 'Centre de préférences fonctionnel en japonais, mais bandeau N1 très succinct sans accès direct TBA (外部送信) ni mention PRI explicite.',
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
        ux: [10, 10, 15, 10, 10], // 55
        wording: [10, 10, 10, 15, 10], // 55
        keyFinding: 'Note 55/55 justifiée par 3 écarts concrets sous PIPA 2026 : refus enfoui en N2, mention 행태정보 absente du N1 et durées de conservation renvoyées hors bannière.',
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
        ux: [10, 10, 15, 15, 10], // 60
        wording: [15, 10, 10, 10, 15], // 60
        keyFinding: 'Traduction PT-BR présente mais 2 écarts ANPD : absence de bouton « Rejeitar tudo » au 1er niveau (−10) et phrase suggérant l\'acceptation en naviguant (−10).',
        bannerMock: {
          position: 'Bandeau Prada (BR)',
          text: 'Ao navegar no site da Prada, você aceita o uso de cookies para melhorar sua experiência.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Configurações',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      },
      PIPL: {
        ux: [10, 15, 15, 10, 15], // 65
        wording: [15, 15, 10, 10, 15], // 65
        keyFinding: 'Version prada.com/cn/zh.html bien traduite et sans consent wall ; points déduits sur l\'absence de choix séparé (单独同意) et de mention transferts hors Chine au N1.',
        bannerMock: {
          position: 'Bandeau prada.com/cn/zh.html (CN)',
          text: 'PRADA使用Cookie以改善您的浏览体验并展示个性化内容，您可在设置中管理偏好。',
          primaryCta: '全部接受',
          secondaryCta: 'Cookie设置',
          tertiaryCta: 'Cookie政策',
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
      LGPD: 'https://www.tiffany.com.br/',
      PIPL: 'https://www.tiffany.cn/'
    },
    audits: {
      GDPR: {
        ux: [15, 20, 15, 15, 15], // 80
        wording: [15, 15, 15, 10, 10], // 65
        keyFinding: 'UX propre avec refus 1 clic sur tiffany.fr (80) ; wording à 65 car plusieurs descriptions de catégories au N2 restent en anglais US.',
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
        keyFinding: 'Référence CPRA sur son marché domestique US : icône CPPA, confirmation explicite du signal GPC et symétrie complète sur les 10 critères.',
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
        keyFinding: 'Site tiffany.co.jp exemplaire : transparence PRI + liste TBA dédiée directement accessible et japonais naturel sur tous les niveaux.',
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
        keyFinding: 'Domaine local tiffany.kr très rigoureux (85/90) ; légères déductions sur l\'accès rapide au retrait sur mobile.',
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
        wording: [15, 20, 15, 15, 15], // 80
        keyFinding: 'Domaine tiffany.com.br clair en portugais (80) ; −10 pts UX car le rejet direct passe par « Preferências de cookies » plutôt qu\'un bouton N1.',
        bannerMock: {
          position: 'Bandeau Tiffany.com.br',
          text: 'A Tiffany & Co. utiliza cookies para oferecer uma melhor experiência de navegação e anúncios personalizados.',
          primaryCta: 'Aceitar todos',
          secondaryCta: 'Preferências de cookies',
          tertiaryCta: 'Política de Privacidade',
          visualParity: 'slight-bias'
        }
      },
      PIPL: {
        ux: [15, 20, 20, 15, 15], // 85
        wording: [20, 20, 15, 15, 15], // 85
        keyFinding: 'Domaine tiffany.cn solide : chinois simplifié intégral, mentions Art. 17 claires et blocage préalable respecté.',
        bannerMock: {
          position: 'Bandeau tiffany.cn (CN)',
          text: '蒂芙尼使用Cookie以保障网站功能、分析访问数据并提供个性化体验，您可随时调整或撤回授权。',
          primaryCta: '全部接受',
          secondaryCta: '仅必要Cookie',
          tertiaryCta: 'Cookie设置',
          visualParity: 'equal'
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
      LGPD: 'https://www.ysl.com/pt-br',
      PIPL: 'https://www.saintlaurent.cn/'
    },
    audits: {
      GDPR: {
        ux: [10, 10, 20, 15, 15], // 70
        wording: [15, 20, 15, 15, 15], // 80
        keyFinding: 'Wording conforme (80) et zéro case pré-cochée ; −20 pts UX car « Continuer sans accepter » reste visuellement secondaire face à « ACCEPTER TOUT ».',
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
        ux: [10, 15, 10, 10, 10], // 55
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Lien « Your Privacy Choices » et politique US clairs (70) ; UX à 55 car l\'opt-out demande plusieurs clics sans bouton Reject N1 ni confirmation GPC.',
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
        ux: [10, 10, 10, 15, 15], // 60
        wording: [10, 10, 10, 20, 15], // 65
        keyFinding: 'Japonais propre (20/20 langue), mais bandeau N1 très succinct sans lien direct vers la notice TBA ni détail des transferts PRI.',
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
        ux: [10, 10, 15, 10, 10], // 55
        wording: [10, 15, 10, 10, 15], // 60
        keyFinding: 'Pas de cookie wall, mais refus N1 absent (−10), centre de préférences partiellement en anglais (−10) et notice 행태정보 générique (−10).',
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
        ux: [10, 10, 15, 10, 15], // 60
        wording: [10, 15, 15, 10, 15], // 65
        keyFinding: 'Absence de « Rejeitar tudo » au 1er niveau (−10), lien de révocation discret (−10) et sous-catégories techniques partiellement en anglais (−10).',
        bannerMock: {
          position: 'Bandeau YSL (BR)',
          text: 'A Saint Laurent utiliza cookies para otimizar sua experiência e personalizar recomendações.',
          primaryCta: 'ACEITAR TODOS',
          secondaryCta: 'PREFERÊNCIAS',
          tertiaryCta: 'Política de Cookies',
          visualParity: 'asymmetric'
        }
      },
      PIPL: {
        ux: [10, 15, 15, 10, 15], // 65
        wording: [15, 15, 10, 10, 15], // 65
        keyFinding: 'Domaine saintlaurent.cn en chinois simplifié et sans consent wall ; points déduits sur le consentement séparé (单独同意) et la mention des transferts hors Chine.',
        bannerMock: {
          position: 'Bandeau saintlaurent.cn (CN)',
          text: '圣罗兰使用Cookie以保障网站功能并提供个性化体验。您可通过Cookie设置管理您的偏好。',
          primaryCta: '全部接受',
          secondaryCta: 'COOKIE设置',
          tertiaryCta: '隐私政策',
          visualParity: 'asymmetric'
        }
      }
    }
  },

  {
    id: 'lecole-vca',
    name: "L'ÉCOLE Van Cleef & Arpels",
    shortName: "L'ÉCOLE VCA",
    monogram: 'ÉC',
    group: 'Richemont',
    sector: 'École des Arts Joailliers (VCA)',
    featured: false,
    vcaEcosystem: true,
    cmp: 'OneTrust',
    brandColor: '#9A7B4F',
    urls: {
      GDPR: 'https://www.lecolevancleefarpels.com/fr',
      CPRA: 'https://www.lecolevancleefarpels.com/en',
      APPI: 'https://www.lecolevancleefarpels.com/ja',
      PIPA: 'https://www.lecolevancleefarpels.com/ko',
      LGPD: null,
      PIPL: 'https://www.lecolevancleefarpels.com/zh'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 15], // 90
        wording: [20, 20, 15, 10, 20], // 85
        keyFinding: 'Socle OneTrust Richemont équilibré au 1er niveau sur /fr ; liste des tiers & durée détaillées uniquement en 2e niveau (à confirmer en Double-Check).',
        bannerMock: {
          position: "Modale basse L'ÉCOLE (FR)",
          text: "L'ÉCOLE, École des Arts Joailliers utilise des cookies pour le fonctionnement du site, la mesure d'audience et la personnalisation de votre visite.",
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Paramètres des cookies',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [15, 15, 15, 15, 15], // 75
        wording: [15, 20, 10, 20, 15], // 80
        keyFinding: 'Version internationale /en accessible aux États-Unis ; mention GPC et lien CPPA Opt-Out dédiés à renforcer sur la couche US.',
        bannerMock: {
          position: "Bandeau L'ÉCOLE (/en — US)",
          text: "L'ÉCOLE, School of Jewelry Arts uses cookies to operate the site, measure audience and improve your experience.",
          primaryCta: 'Accept All',
          secondaryCta: 'Reject All',
          tertiaryCta: 'Cookie Settings',
          visualParity: 'equal'
        }
      },
      APPI: {
        ux: [15, 10, 15, 15, 15], // 70
        wording: [15, 10, 15, 20, 15], // 75
        keyFinding: 'Version japonaise /ja soignée ; lien direct vers le tableau des transmissions externes TBA (外部送信) à remonter au 1er niveau.',
        bannerMock: {
          position: "Bandeau L'ÉCOLE (/ja — JP)",
          text: 'レコール ジュエリーと宝飾芸術の学校では、サイトの機能提供および利用状況分析のためCookieを使用しています。',
          primaryCta: 'すべて同意',
          secondaryCta: 'すべて拒否',
          tertiaryCta: 'Cookie設定',
          visualParity: 'equal'
        }
      },
      PIPA: {
        ux: [15, 15, 20, 10, 15], // 75
        wording: [15, 15, 10, 15, 15], // 70
        keyFinding: 'Version coréenne /ko sans cookie wall ; mentions PIPA 2024–2026 sur les rôles éditeur/partenaires et bouton de retrait mobile à préciser.',
        bannerMock: {
          position: "Bandeau L'ÉCOLE (/ko — KR)",
          text: '레콜 주얼리 예술 학교는 웹사이트 기능 및 방문 분석을 위해 쿠키를 사용합니다.',
          primaryCta: '모두 동의',
          secondaryCta: '모두 거부',
          tertiaryCta: '쿠키 설정',
          visualParity: 'equal'
        }
      },
      LGPD: null,
      PIPL: {
        ux: [15, 20, 20, 15, 15], // 85
        wording: [20, 15, 15, 15, 15], // 80
        keyFinding: 'Version chinoise /zh (campus Shanghai) complète en chinois simplifié ; consentement séparé (单独同意) et notice transferts hors Chine à renforcer au N1.',
        bannerMock: {
          position: "Bandeau L'ÉCOLE (/zh — CN)",
          text: 'L’ÉCOLE珠宝艺术中心使用Cookie以保障网站运行及分析访问数据，您可随时调整Cookie偏好。',
          primaryCta: '全部同意',
          secondaryCta: '全部拒绝',
          tertiaryCta: 'Cookie设置',
          visualParity: 'equal'
        }
      }
    }
  },

  {
    id: 'dance-reflections',
    name: 'Dance Reflections (VCA)',
    shortName: 'Dance Reflections',
    monogram: 'DR',
    group: 'Richemont',
    sector: 'Programme Culturel & Danse (VCA)',
    featured: false,
    vcaEcosystem: true,
    cmp: 'OneTrust',
    brandColor: '#7C6A53',
    urls: {
      GDPR: 'https://www.dancereflections-vancleefarpels.com/fr',
      CPRA: 'https://www.dancereflections-vancleefarpels.com/en',
      APPI: null,
      PIPA: null,
      LGPD: null,
      PIPL: 'https://dancereflections.vancleefarpels.cn/'
    },
    audits: {
      GDPR: {
        ux: [20, 20, 20, 15, 15], // 90
        wording: [20, 20, 15, 15, 20], // 90
        keyFinding: 'Site institutionnel /fr propre sous OneTrust avec parité CTA et lien « Gestion des cookies » en pied de page (à confirmer par capture DOM).',
        bannerMock: {
          position: 'Modale Dance Reflections (/fr)',
          text: 'Dance Reflections by Van Cleef & Arpels utilise des cookies pour assurer le bon fonctionnement du site, mesurer son audience et afficher des contenus multimédias.',
          primaryCta: 'Tout accepter',
          secondaryCta: 'Tout refuser',
          tertiaryCta: 'Préférences cookies',
          visualParity: 'equal'
        }
      },
      CPRA: {
        ux: [15, 15, 10, 15, 15], // 70
        wording: [15, 15, 10, 20, 15], // 75
        keyFinding: 'Portail global /en accessible US : lien « Cookie preferences » présent, mais icône « Your Privacy Choices » et confirmation GPC à expliciter.',
        bannerMock: {
          position: 'Bandeau Dance Reflections (/en)',
          text: 'Dance Reflections by Van Cleef & Arpels uses cookies for site functionality, analytics, and embedded video content.',
          primaryCta: 'Accept All',
          secondaryCta: 'Reject All',
          tertiaryCta: 'Cookie Preferences',
          visualParity: 'equal'
        }
      },
      APPI: null,
      PIPA: null,
      LGPD: null,
      PIPL: {
        ux: [15, 15, 20, 15, 15], // 80
        wording: [20, 15, 15, 15, 15], // 80
        keyFinding: 'Portail dédié Chine (dancereflections.vancleefarpels.cn) en chinois simplifié sans consent wall ; mentions Art. 17 & consentement séparé à affiner.',
        bannerMock: {
          position: 'Bandeau dancereflections.vancleefarpels.cn (CN)',
          text: '梵克雅宝Dance Reflections使用Cookie以保障网站运行、分析访问情况及播放视频内容，您可自由管理授权。',
          primaryCta: '全部同意',
          secondaryCta: '仅必要Cookie',
          tertiaryCta: 'Cookie设置',
          visualParity: 'equal'
        }
      }
    }
  }
];

window.CMP_FINDINGS_EN = {
  vca: {
    GDPR: 'Exemplary Layer-1 button parity & 1-click reject; −5 pts for subtle footer revocation link and Layer-2 vendor list.',
    CPRA: '"Your Privacy Choices" link & GPC detection active; −10 wording pts because GPC handling is not explicitly stated in banner copy.',
    APPI: 'Polished Japanese copy and balanced controls; −10 pts because the TBA external transmission table sits on a policy subpage.',
    PIPA: 'Clean Korean UX with no cookie wall; −10 wording pts because publisher vs. ad-network behavioral roles are brief on Layer 1.',
    LGPD: 'ANPD-aligned PT-BR banner with Layer-1 "Rejeitar todos"; −10 pts because DPO (Encarregado) contact is only in the policy footer.',
    PIPL: 'Dedicated vancleefarpels.cn in full Simplified Chinese with no consent wall or pre-ticked boxes; slight room on separate transfer consent.'
  },
  hermes: {
    GDPR: 'No gaps found on Didomi FR: strict Layer-1 symmetry, zero pre-ticked boxes, neutral tone, and direct vendor transparency.',
    CPRA: 'Symmetric opt-out flow with automatic GPC recognition; −5 pts for Sensitive PI disclosure handled via external link.',
    APPI: 'Exemplary Japanese localization with direct access to TBA external recipients; −5 pts on Layer-1 cross-border notice.',
    PIPA: 'Separate behavioral consent and full Korean copy; −5 pts for slightly stronger visual contrast on the Accept button.',
    LGPD: 'Strict Layer-1 "Aceitar tudo / Rejeitar tudo" parity and native Portuguese; −5 pts for DPO link placement.',
    PIPL: 'Highly compliant hermes.cn setup: separate consent (单独同意), clear Simplified Chinese, and full Art. 17 & cross-border disclosures.'
  },
  'louis-vuitton': {
    GDPR: 'Strong legal wording and direct reject present; −10 UX pts because filled "Accept All" visually outweighs outlined "Reject All".',
    CPRA: 'Strong Notice at Collection & Sell/Share wording; −10 UX pts because full opt-out requires an extra modal click.',
    APPI: 'Good APPI & TBA transparency in Japan; −10 UX pts for acceptance-leaning contrast and slightly nudging wording.',
    PIPA: 'Complete Korean behavioral opt-in and documentation; −10 UX pts for pro-accept hierarchy and subtle refusal right notice.',
    LGPD: 'Impeccable native PT-BR copy and clear purposes; −10 UX pts for higher contrast on "Aceitar todos".',
    PIPL: 'Thorough Art. 17 & cross-border disclosures on louisvuitton.cn; −10 UX pts for visual prominence on the "Accept All" button.'
  },
  chanel: {
    GDPR: 'Strictly symmetric monochrome UX (95); −10 wording pts because Layer-1 purpose descriptions are very brief.',
    CPRA: 'Symmetric layout with no dark patterns; −10 UX & wording pts because GPC signal status is neither shown nor explained in UI.',
    APPI: 'Clean Japanese buttons (UX 75); wording (60) reflects missing Layer-1 PRI mention, TBA table link, and cross-border notice.',
    PIPA: 'Unbiased flow (UX 80); wording (60) penalized because PIPA 2024–2026 behavioral tracking, retention, and ad-role copy stays generic.',
    LGPD: 'Exemplary button parity in Brazil (UX 85); −10 wording pts for granular purposes and DPO details placed outside the banner.',
    PIPL: 'Well-balanced chanel.cn interface in native Chinese; −10 wording pts on Layer-1 cross-border transfer & Art. 24 targeting disclosures.'
  },
  dior: {
    GDPR: 'Solid legal copy (85) and zero pre-ticked boxes; −10 UX pts because "Continue without accepting" is a low-emphasis text link.',
    CPRA: 'Compliant "Sell or Share" wording (80); UX at 60 due to multi-click opt-out via Settings and no visible GPC badge.',
    APPI: 'Well-documented TBA notice on /ja_jp (75); −10 UX pts for visual asymmetry between Accept All and Manage Settings.',
    PIPA: 'Strong Korean behavioral disclosure (80); UX at 65 because refusal is routed through preferences with pro-accept styling.',
    LGPD: 'Clear PT-BR copy (80) and prior blocking; −20 UX pts for lacking an equal-weight Layer-1 "Rejeitar tudo" button.',
    PIPL: 'Complete Art. 17 copy on dior.cn (85); −20 UX pts because reject/manage choices are visually subordinated to Accept All.'
  },
  cartier: {
    GDPR: 'Clean Richemont OneTrust baseline (90/85) with CTA parity; minor room on Layer-1 purpose detail and neutral close.',
    CPRA: 'Symmetric CPRA flow with active GPC (80/75); Layer-2 preference center copy is slightly legalistic.',
    APPI: 'Balanced Japanese buttons and PRI notice (80/80); full TBA transmission table sits on a linked subpage.',
    PIPA: 'Solid PIPA compliance (75/70); −10 wording pts because a few Layer-2 third-party category labels remain in English.',
    LGPD: 'Dedicated cartier.com.br well localized for ANPD (90/85) with Layer-1 reject; DPO contact surfaced on Layer 2.',
    PIPL: 'Compliant cartier.cn with clear Simplified Chinese and prior blocking; cross-border transfer detail is concise on Layer 1.'
  },
  gucci: {
    GDPR: 'Direct refusal present and zero pre-ticked boxes; −20 UX pts for pro-Accept contrast and subtle footer revocation link.',
    CPRA: '"Your Privacy Choices" link present (70); UX at 60 due to multi-click opt-out through Settings and no visible GPC indicator.',
    APPI: 'Clean Japanese with settings access; −20 pts for lacking a direct TBA table link and explicit Layer-1 PRI blocking notice.',
    PIPA: 'No cookie wall and clear Korean; points deducted for 2-click refusal and overly brief Layer-1 behavioral tracking disclosure.',
    LGPD: 'Prior blocking in place, but −20 UX pts for missing Layer-1 "Rejeitar tudo" and residual English strings in Layer 2.',
    PIPL: 'Full Simplified Chinese on gucci.cn with no consent wall; points deducted on separate consent and cross-border transparency.'
  },
  prada: {
    GDPR: 'Updated after direct visual check: uniform Layer-1 buttons and balanced hierarchy (pending full DOM/screenshot double-check).',
    CPRA: 'Compliant US policy & footer link, but multi-step opt-out (−10 symmetry) and no visible GPC confirmation indicator (−10).',
    APPI: 'Working Japanese preference center, but very brief Layer-1 banner without direct TBA link or explicit PRI disclosure.',
    PIPA: '55/55 reflects 3 concrete PIPA 2026 gaps: Layer-2 buried reject, missing Layer-1 behavioral notice, and retention moved off-banner.',
    LGPD: 'PT-BR translation present, but 2 ANPD gaps: no Layer-1 "Rejeitar tudo" button (−10) and browsing-implies-consent phrasing (−10).',
    PIPL: 'Well-translated prada.com/cn/zh.html with no consent wall; deductions for missing separate consent and Layer-1 CBDT disclosure.'
  },
  tiffany: {
    GDPR: 'Clean UX with 1-click reject on tiffany.fr (80); wording at 65 because several Layer-2 category descriptions remain in US English.',
    CPRA: 'US home-market CPRA benchmark: CPPA icon, explicit GPC confirmation, and full symmetry across all 10 criteria.',
    APPI: 'Exemplary tiffany.co.jp: clear PRI disclosure, directly linked TBA table, and natural Japanese copy across layers.',
    PIPA: 'Rigorous local tiffany.kr domain (85/90); minor deductions on mobile quick-withdrawal visibility.',
    LGPD: 'Clear Portuguese on tiffany.com.br (80); −10 UX pts because direct reject requires opening "Preferências de cookies".',
    PIPL: 'Solid tiffany.cn setup: full Simplified Chinese, clear Art. 17 disclosures, and prior blocking respected.'
  },
  ysl: {
    GDPR: 'Compliant wording (80) and zero pre-ticked boxes; −20 UX pts because "Continue without accepting" is visually secondary to "ACCEPT ALL".',
    CPRA: 'Clear US policy & "Your Privacy Choices" link (70); UX at 55 due to multi-click opt-out without Layer-1 reject or GPC badge.',
    APPI: 'Natural Japanese copy (20/20 language), but minimal Layer-1 banner with no direct TBA link or PRI third-party detail.',
    PIPA: 'No cookie wall, but no Layer-1 reject (−10), preference center partially in English (−10), and generic behavioral notice (−10).',
    LGPD: 'Missing Layer-1 "Rejeitar tudo" (−10), subtle revocation link (−10), and technical subcategories partially left in English (−10).',
    PIPL: 'Simplified Chinese saintlaurent.cn with no consent wall; deductions for missing separate consent and Layer-1 cross-border notice.'
  },
  'lecole-vca': {
    GDPR: 'Balanced Richemont OneTrust Layer-1 on /fr; vendor list & retention detailed only on Layer 2 (pending DOM capture double-check).',
    CPRA: 'Global /en portal accessible in US; CPPA "Your Privacy Choices" link and GPC confirmation notice should be strengthened.',
    APPI: 'Polished Japanese /ja portal; direct Layer-1 link to TBA external transmission table should be surfaced.',
    PIPA: 'Korean /ko portal with no cookie wall; PIPA 2024–2026 publisher/partner roles and mobile opt-out link can be clearer.',
    PIPL: 'Shanghai /zh portal in full Simplified Chinese; Layer-1 separate consent (单独同意) & cross-border notice can be strengthened.'
  },
  'dance-reflections': {
    GDPR: 'Clean institutional /fr site on OneTrust with CTA parity and footer revocation link (pending live DOM capture).',
    CPRA: 'Global /en portal accessible in US: Cookie preferences link present, but CPPA opt-out icon & GPC confirmation should be added.',
    PIPL: 'Dedicated China portal (dancereflections.vancleefarpels.cn) in Simplified Chinese without consent wall; Art. 17 & separate consent can be refined.'
  }
};
