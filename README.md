# Privacy Auditor — Benchmark CMP UX & Wording (Luxe)

Outil interactif d'analyse et de benchmark des bannières cookies (**CMP**) des 10 plus grandes maisons de luxe internationales (incluant **Van Cleef & Arpels**) sur **6 législations majeures** basées sur les textes les plus récents (2024–2026), avec justification transparente de chaque note et détail des points déduits.

## Législations & Pays couverts

| Code | Pays | Autorité | Textes récents intégrés |
| :--- | :--- | :--- | :--- |
| **GDPR** | France (UE) | CNIL & EDPB | RGPD Art. 5 & 7, Loi I&L Art. 82, Lignes directrices CNIL & EDPB Cookie Banner Taskforce |
| **CPRA** | États-Unis (Californie) | CPPA & Cal. AG | CCPA/CPRA §1798.135, Regs §7004 (Symmetry in Choice), CPPA Advisory 2024-02, Global Privacy Control (GPC) |
| **APPI** | Japon | PPC & MIC | APPI Art. 26-2/31 (*Personally Referable Information*) + *Telecommunications Business Act* (TBA Art. 27-12, 外部送信) |
| **PIPA** | Corée du Sud | PIPC | Directive PIPC 2024 sur les données comportementales (행태정보) & Amendement PIPA du 11 sept. 2026 (jusqu'à 10 % du CA) |
| **LGPD** | Brésil *(parfois notée LGPR)* | ANPD | LGPD Lei nº 13.709/2018 (Art. 6, 8 & 9) & *Guia Orientativo sobre Cookies* de l'ANPD |
| **PIPL** | Chine | CAC, MIIT & TC260 | PIPL Art. 14/17/29/39 (单独同意), Mesures d'audit CAC (1er mai 2025) & standards TC260 |

## Maisons incluses (Panel de 10)

1. **Van Cleef & Arpels** *(Richemont — mise en avant)*
2. **Hermès** *(Indépendant)*
3. **Louis Vuitton** *(LVMH)*
4. **Chanel** *(Indépendant)*
5. **Dior** *(LVMH)*
6. **Cartier** *(Richemont)*
7. **Gucci** *(Kering)*
8. **Prada** *(Indépendant)*
9. **Tiffany & Co.** *(LVMH)*
10. **Saint Laurent** *(Kering)*

*(Vous pouvez également ajouter n'importe quelle autre marque via le bouton « Ajouter un site ».)*

## Lancer l'outil (mode Crawl en direct)

```bash
cd Privacy-Auditor
python3 server.py
```
Puis ouvrez `http://localhost:8080` : le bouton **« Actualiser l'audit (Crawl) »** (protégé par une popup de confirmation de sécurité) pilote directement votre Google Chrome local pour capturer Niveau 1, Niveau 2 (Préférences) et pied de page, mesurer objectivement le DOM/CSS et joindre les captures réelles à chaque point de l'audit.

*(Ouverture statique hors-ligne toujours possible via `index.html`, sans le crawl en direct.)*

## Protocole Double-Check (captures réelles & mesures DOM/CSS)

Pour vérifier automatiquement les bannières réelles avec votre Google Chrome local (zéro dépendance Python externe) :

```bash
# Passe 1 : capture PNG + mesures CSS/DOM (dimensions, couleurs, contraste WCAG, cookies avant clic)
python3 scripts/double_check.py --law GDPR --headed

# Ou sur une seule maison (ex. Prada)
python3 scripts/double_check.py --law GDPR --brand prada --headed
```

Le script enregistre les captures dans `captures/<LOI>/`, écrit les preuves dans `data/verified_audits.js` et génère un rapport Markdown dans `captures/double_check_report_<LOI>.md`. Pour les pays hors France (`CPRA`, `APPI`, `PIPA`, `LGPD`, `PIPL`), activez préalablement votre VPN dans le pays cible.
