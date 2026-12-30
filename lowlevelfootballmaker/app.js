/* ==========================================================================
   LOW-LEVEL FC STUDIO — GENERATOR ENGINE (v2)
   ========================================================================== */

const EXPORT_SITE_CSS = "/* ==========================================================================\n   GENERATED CLUB WEBSITE STYLES (SHARED + 3 DISTINCT THEMES)\n   ========================================================================== */\n.club-site {\n  --club-primary: #b91c1c;\n  --club-secondary: #111827;\n  --club-accent: #facc15;\n  --club-bg: #ebeff3;\n  --club-surface: #ffffff;\n  --club-text: #14181f;\n  --club-muted: #52606d;\n  --club-border: #cfd8e3;\n  --club-radius: 2px;\n  --club-heading-font: 'Oswald', Impact, sans-serif;\n\n  background: var(--club-bg);\n  color: var(--club-text);\n  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  min-height: 100vh;\n}\n\n.club-site * {\n  box-sizing: border-box;\n}\n\n.club-container {\n  max-width: 1180px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n\n/* Uploaded Crest Helpers */\n.uploaded-crest-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.uploaded-crest-framed {\n  border-radius: 50%;\n  border: 4px solid var(--club-accent);\n  box-shadow: 0 0 0 3px var(--club-primary);\n  background: #fff;\n}\n\n/* Top Announcement Ticker */\n.club-ticker {\n  background: var(--club-accent);\n  color: #111827;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.03em;\n  padding: 8px 16px;\n  text-align: center;\n  border-bottom: 2px solid rgba(0, 0, 0, 0.2);\n}\n\n/* Club Header */\n.club-header {\n  background: var(--club-secondary);\n  color: #ffffff;\n  border-bottom: 5px solid var(--club-primary);\n}\n\n.club-header-inner {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 0;\n  gap: 16px;\n}\n\n.club-identity {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  text-decoration: none;\n  color: #fff;\n}\n\n.club-logo-box {\n  width: 72px;\n  height: 72px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.club-logo-box svg,\n.club-logo-box img {\n  width: 100%;\n  height: 100%;\n}\n\n.club-title-block h1 {\n  margin: 0;\n  font-family: var(--club-heading-font);\n  font-size: 32px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  line-height: 1.05;\n}\n\n.club-title-block p {\n  margin: 4px 0 0;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.78);\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n\n.club-header-sponsor {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  text-decoration: none;\n}\n\n.club-header-sponsor small {\n  display: block;\n  font-size: 9.5px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: rgba(255, 255, 255, 0.7);\n  font-weight: 700;\n  text-align: right;\n  margin-bottom: 3px;\n}\n\n.club-header-sponsor img {\n  display: block;\n  height: 48px;\n  width: 138px;\n  object-fit: cover;\n  border: 2px solid rgba(255, 255, 255, 0.35);\n  background: #fff;\n}\n\n/* Navigation Bar */\n.club-nav {\n  background: var(--club-primary);\n  border-bottom: 1px solid rgba(0, 0, 0, 0.25);\n}\n\n.club-nav-inner {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.club-nav-links {\n  display: flex;\n  flex-wrap: wrap;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n.club-nav-links a {\n  display: block;\n  padding: 12px 15px;\n  color: #fff;\n  text-decoration: none;\n  font-family: var(--club-heading-font);\n  font-size: 14.5px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n\n.club-nav-links a:hover {\n  background: rgba(0, 0, 0, 0.22);\n}\n\n.club-nav-cta {\n  background: var(--club-accent);\n  color: #111827 !important;\n  padding: 7px 14px !important;\n  border-radius: 2px;\n  font-weight: 800 !important;\n  margin: 6px 0;\n  text-decoration: none;\n  font-size: 12.5px;\n  font-family: var(--club-heading-font);\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  cursor: pointer;\n  border: 1px solid rgba(0, 0, 0, 0.2);\n}\n\n/* Hero Section */\n.club-hero {\n  position: relative;\n  min-height: 420px;\n  display: flex;\n  align-items: flex-end;\n  background-size: cover;\n  background-position: center;\n  color: #fff;\n  overflow: hidden;\n}\n\n.club-hero-overlay {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba(10, 14, 22, 0.22) 0%, rgba(10, 14, 22, 0.88) 100%);\n}\n\n.club-hero-content {\n  position: relative;\n  z-index: 2;\n  padding: 46px 0 40px;\n  width: 100%;\n}\n\n.club-hero-tag {\n  display: inline-block;\n  background: var(--club-primary);\n  color: #fff;\n  font-family: var(--club-heading-font);\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  padding: 4px 11px;\n  margin-bottom: 12px;\n}\n\n.club-hero h2 {\n  margin: 0 0 12px;\n  font-family: var(--club-heading-font);\n  font-size: clamp(32px, 5vw, 52px);\n  line-height: 1.03;\n  text-transform: uppercase;\n  max-width: 780px;\n  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.45);\n}\n\n.club-hero p {\n  margin: 0 0 22px;\n  font-size: 15.5px;\n  max-width: 640px;\n  color: rgba(255, 255, 255, 0.9);\n}\n\n.club-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n\n.club-btn-primary {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: var(--club-primary);\n  color: #fff;\n  border: 2px solid var(--club-primary);\n  padding: 11px 20px;\n  border-radius: var(--club-radius);\n  font-family: var(--club-heading-font);\n  font-size: 14.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.club-btn-secondary {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(0, 0, 0, 0.35);\n  color: #fff;\n  border: 2px solid #fff;\n  padding: 11px 20px;\n  border-radius: var(--club-radius);\n  font-family: var(--club-heading-font);\n  font-size: 14.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n/* Matchday Strip */\n.match-strip {\n  background: var(--club-secondary);\n  color: #fff;\n  border-top: 3px solid var(--club-accent);\n  border-bottom: 3px solid var(--club-primary);\n}\n\n.match-strip-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n\n@media (max-width: 800px) {\n  .match-strip-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.match-box {\n  padding: 18px 22px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.match-box + .match-box {\n  border-left: 1px solid rgba(255, 255, 255, 0.14);\n}\n\n@media (max-width: 800px) {\n  .match-box + .match-box {\n    border-left: none;\n    border-top: 1px solid rgba(255, 255, 255, 0.14);\n  }\n}\n\n.match-box-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.09em;\n  color: var(--club-accent);\n  margin-bottom: 6px;\n}\n\n.match-teams {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n  font-family: var(--club-heading-font);\n  font-size: 20px;\n  text-transform: uppercase;\n}\n\n.match-mini-crest {\n  width: 32px;\n  height: 32px;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.match-mini-crest svg,\n.match-mini-crest img {\n  width: 100%;\n  height: 100%;\n}\n\n.match-score-pill {\n  background: var(--club-primary);\n  color: #fff;\n  padding: 3px 11px;\n  font-size: 18px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n}\n\n.match-meta-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.75);\n  margin-top: 6px;\n}\n\n/* Main Content Layout */\n.club-section {\n  padding: 42px 0;\n}\n\n.club-section-alt {\n  background: rgba(0, 0, 0, 0.03);\n  border-top: 1px solid var(--club-border);\n  border-bottom: 1px solid var(--club-border);\n}\n\n.section-header-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 22px;\n  padding-bottom: 9px;\n  border-bottom: 3px solid var(--club-primary);\n}\n\n.section-header-bar h2 {\n  margin: 0;\n  font-family: var(--club-heading-font);\n  font-size: 28px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n\n.section-header-bar span {\n  font-size: 12.5px;\n  color: var(--club-muted);\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n\n.two-col-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.85fr) minmax(300px, 1fr);\n  gap: 26px;\n  align-items: start;\n}\n\n@media (max-width: 900px) {\n  .two-col-layout {\n    grid-template-columns: 1fr;\n  }\n}\n\n/* News Cards */\n.news-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 18px;\n}\n\n@media (max-width: 720px) {\n  .news-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.news-card {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  border-radius: var(--club-radius);\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  cursor: pointer;\n}\n\n.news-card:hover {\n  border-color: var(--club-primary);\n}\n\n.news-card-img-wrap {\n  position: relative;\n  aspect-ratio: 16 / 10;\n  overflow: hidden;\n  background: #111;\n}\n\n.news-card-img-wrap img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.news-badge {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  background: var(--club-primary);\n  color: #fff;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  padding: 4px 10px;\n  letter-spacing: 0.06em;\n}\n\n.news-card-body {\n  padding: 15px 16px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n\n.news-date {\n  font-size: 11.5px;\n  color: var(--club-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  margin-bottom: 5px;\n}\n\n.news-card-body h3 {\n  margin: 0 0 8px;\n  font-family: var(--club-heading-font);\n  font-size: 20px;\n  line-height: 1.18;\n}\n\n.news-card-body p {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  color: var(--club-muted);\n  flex: 1;\n}\n\n.news-read-more {\n  font-size: 12px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--club-primary);\n  letter-spacing: 0.05em;\n}\n\n/* Sidebar Widgets & League Table */\n.club-widget {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  border-radius: var(--club-radius);\n  overflow: hidden;\n  margin-bottom: 20px;\n}\n\n.club-widget-head {\n  background: var(--club-secondary);\n  color: #fff;\n  padding: 11px 15px;\n  font-family: var(--club-heading-font);\n  font-size: 16.5px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  border-bottom: 3px solid var(--club-primary);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.club-widget-body {\n  padding: 15px;\n}\n\n.league-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.league-table th {\n  text-align: left;\n  padding: 8px 6px;\n  background: rgba(0, 0, 0, 0.04);\n  font-size: 11px;\n  text-transform: uppercase;\n  color: var(--club-muted);\n  border-bottom: 1px solid var(--club-border);\n}\n\n.league-table td {\n  padding: 8px 6px;\n  border-bottom: 1px solid var(--club-border);\n}\n\n.league-table th:nth-child(n+3),\n.league-table td:nth-child(n+3) {\n  text-align: center;\n}\n\n.league-table tr.is-our-club {\n  background: var(--club-primary);\n  color: #fff;\n  font-weight: 800;\n}\n\n.league-table tr.is-our-club td {\n  border-bottom-color: var(--club-primary);\n}\n\n.lottery-box {\n  background: var(--club-secondary);\n  border-top: 4px solid var(--club-accent);\n  color: #fff;\n  padding: 20px 18px;\n}\n\n.lottery-box h4 {\n  margin: 0 0 6px;\n  font-family: var(--club-heading-font);\n  font-size: 22px;\n  text-transform: uppercase;\n  color: var(--club-accent);\n}\n\n.lottery-box p {\n  margin: 0 0 14px;\n  font-size: 13px;\n  opacity: 0.9;\n}\n\n.admission-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  font-size: 13.5px;\n}\n\n.admission-list li {\n  display: flex;\n  justify-content: space-between;\n  padding: 7px 0;\n  border-bottom: 1px dashed var(--club-border);\n}\n\n.admission-list li:last-child {\n  border-bottom: none;\n}\n\n/* US Programs \u2014 Structured Athletic Grid (NOT rounded SaaS pricing cards) */\n.programs-table-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  border: 2px solid var(--club-secondary);\n  background: var(--club-surface);\n}\n\n@media (max-width: 900px) {\n  .programs-table-grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (max-width: 550px) {\n  .programs-table-grid { grid-template-columns: 1fr; }\n}\n\n.program-track {\n  padding: 20px 18px;\n  border-right: 1px solid var(--club-border);\n  border-bottom: 1px solid var(--club-border);\n  border-top: 5px solid var(--club-primary);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.program-track:last-child {\n  border-right: none;\n}\n\n.program-track-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 8px;\n  margin-bottom: 12px;\n  border-bottom: 1px solid var(--club-border);\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--club-primary);\n}\n\n.program-track h3 {\n  margin: 0 0 8px;\n  font-family: var(--club-heading-font);\n  font-size: 23px;\n  text-transform: uppercase;\n  line-height: 1.1;\n}\n\n.program-track p {\n  margin: 0 0 18px;\n  font-size: 13.5px;\n  color: var(--club-muted);\n}\n\n.program-track-btn {\n  display: block;\n  width: 100%;\n  background: var(--club-secondary);\n  color: #fff;\n  border: none;\n  padding: 10px 12px;\n  font-family: var(--club-heading-font);\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  cursor: pointer;\n  text-align: left;\n}\n\n.program-track-btn:hover {\n  background: var(--club-primary);\n}\n\n/* Indie Merch Cards */\n.cards-grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 18px;\n}\n\n@media (max-width: 820px) {\n  .cards-grid-3 { grid-template-columns: 1fr; }\n}\n\n.merch-card {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.merch-card h3 {\n  margin: 0 0 6px;\n  font-family: var(--club-heading-font);\n  font-size: 21px;\n  text-transform: uppercase;\n}\n\n.merch-card p {\n  margin: 0 0 14px;\n  font-size: 13px;\n  color: var(--club-muted);\n}\n\n.merch-art {\n  height: 146px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 14px;\n  background: rgba(0, 0, 0, 0.04);\n  border: 1px solid var(--club-border);\n}\n\n.merch-price-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: auto;\n  padding-top: 10px;\n  border-top: 1px solid var(--club-border);\n}\n\n.merch-price {\n  font-family: var(--club-heading-font);\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--club-primary);\n}\n\n/* Recruitment Banner */\n.club-cta-banner {\n  background: var(--club-secondary);\n  border-left: 6px solid var(--club-primary);\n  color: #fff;\n  padding: 30px 26px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n}\n\n.club-cta-banner h3 {\n  margin: 0 0 6px;\n  font-family: var(--club-heading-font);\n  font-size: 30px;\n  text-transform: uppercase;\n}\n\n.club-cta-banner p {\n  margin: 0;\n  max-width: 620px;\n  opacity: 0.88;\n  font-size: 14.5px;\n}\n\n/* ==========================================================================\n   LOCAL SPONSORS LOGO WALL (REAL GRAPHIC BANNERS + MIXED JPEG QUALITY)\n   ========================================================================== */\n.sponsors-section {\n  background: var(--club-surface);\n  border-top: 4px solid var(--club-primary);\n  padding: 46px 0;\n}\n\n.sponsors-intro {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 24px;\n  padding-bottom: 10px;\n  border-bottom: 2px solid var(--club-border);\n}\n\n.sponsors-intro h2 {\n  margin: 0;\n  font-family: var(--club-heading-font);\n  font-size: 28px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n\n.sponsors-intro p {\n  margin: 0;\n  font-size: 13.5px;\n  color: var(--club-muted);\n}\n\n/* Main Shirt Sponsor Board */\n.main-sponsor-board {\n  display: grid;\n  grid-template-columns: minmax(280px, 460px) 1fr;\n  gap: 22px;\n  align-items: center;\n  padding: 18px;\n  background: #f4f4f2;\n  border: 2px solid #cbd5e1;\n  margin-bottom: 24px;\n  color: #111827;\n}\n\n@media (max-width: 760px) {\n  .main-sponsor-board {\n    grid-template-columns: 1fr;\n  }\n}\n\n.main-sponsor-banner-img {\n  width: 100%;\n  height: auto;\n  display: block;\n  border: 2px solid #1e293b;\n  background: #fff;\n}\n\n.main-sponsor-copy span {\n  display: inline-block;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.07em;\n  color: #b91c1c;\n  margin-bottom: 4px;\n}\n\n.main-sponsor-copy h3 {\n  margin: 0 0 6px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 24px;\n  text-transform: uppercase;\n  color: #111827;\n}\n\n.main-sponsor-copy p {\n  margin: 0 0 8px;\n  font-size: 13.5px;\n  color: #374151;\n}\n\n.main-sponsor-copy .sp-tel {\n  font-family: 'Oswald', sans-serif;\n  font-size: 17px;\n  font-weight: 700;\n  color: #1e3a8a;\n}\n\n/* 8 Local Pitchside Sponsor Graphic Boards */\n.local-sponsors-wall {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n}\n\n@media (max-width: 920px) {\n  .local-sponsors-wall { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (max-width: 500px) {\n  .local-sponsors-wall { grid-template-columns: 1fr; }\n}\n\n.sponsor-ad-slot {\n  background: #ffffff;\n  border: 1px solid #cbd5e1;\n  padding: 8px;\n  display: flex;\n  flex-direction: column;\n  color: #111827;\n}\n\n.sponsor-ad-img-box {\n  width: 100%;\n  aspect-ratio: 17 / 8;\n  overflow: hidden;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.sponsor-ad-img-box img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n/* Authentic non-league quirk: a couple of logos pasted with awkward stretch or low-res upscale */\n.sponsor-ad-slot.is-crusty .sponsor-ad-img-box img {\n  image-rendering: auto;\n  filter: contrast(1.06) saturate(1.08);\n}\n\n.sponsor-ad-slot.is-bad-crop .sponsor-ad-img-box {\n  padding: 5px;\n  background: #ffffff;\n}\n\n.sponsor-ad-slot.is-bad-crop .sponsor-ad-img-box img {\n  object-fit: fill;\n}\n\n.sponsor-ad-caption {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 6px;\n  padding-top: 7px;\n  font-size: 11px;\n  color: #475569;\n}\n\n.sponsor-ad-caption strong {\n  color: #111827;\n  font-size: 11.5px;\n}\n\n.sponsor-pitch-cta {\n  margin-top: 22px;\n  padding: 14px 18px;\n  border: 1px dashed var(--club-border);\n  text-align: center;\n  font-size: 13.5px;\n  color: var(--club-muted);\n}\n\n/* Club Footer */\n.club-footer {\n  background: var(--club-secondary);\n  color: rgba(255, 255, 255, 0.84);\n  padding: 40px 0 26px;\n  border-top: 5px solid var(--club-primary);\n}\n\n.club-footer-grid {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr;\n  gap: 28px;\n  margin-bottom: 26px;\n}\n\n@media (max-width: 780px) {\n  .club-footer-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.club-footer h4 {\n  margin: 0 0 10px;\n  font-family: var(--club-heading-font);\n  font-size: 16.5px;\n  text-transform: uppercase;\n  color: var(--club-accent);\n  letter-spacing: 0.05em;\n}\n\n.club-footer p,\n.club-footer li {\n  font-size: 13px;\n  line-height: 1.65;\n}\n\n.club-footer ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n.club-footer-bottom {\n  padding-top: 16px;\n  border-top: 1px solid rgba(255, 255, 255, 0.14);\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 10px;\n  font-size: 12px;\n  color: rgba(255, 255, 255, 0.62);\n}\n\n/* ==========================================================================\n   THEME VARIATIONS\n   ========================================================================== */\n\n/* 1. UK Non-League Classic */\n.club-site.theme-non-league {\n  --club-bg: #ebeff3;\n  --club-surface: #ffffff;\n  --club-text: #141b24;\n  --club-muted: #516070;\n  --club-border: #cfd8e3;\n  --club-radius: 2px;\n  --club-heading-font: 'Oswald', sans-serif;\n}\n\n.club-site.theme-non-league .club-hero {\n  min-height: 360px;\n  border-bottom: 4px solid var(--club-accent);\n}\n\n/* 2. US Community & Academy */\n.club-site.theme-us-academy {\n  --club-bg: #ffffff;\n  --club-surface: #f8fafc;\n  --club-text: #0f172a;\n  --club-muted: #475569;\n  --club-border: #d5dce4;\n  --club-radius: 2px;\n  --club-heading-font: 'Barlow Condensed', sans-serif;\n}\n\n.club-site.theme-us-academy .club-header {\n  background: #ffffff;\n  color: #0f172a;\n  border-bottom: 4px solid var(--club-primary);\n}\n\n.club-site.theme-us-academy .club-identity {\n  color: #0f172a;\n}\n\n.club-site.theme-us-academy .club-title-block p {\n  color: #475569;\n}\n\n.club-site.theme-us-academy .club-header-sponsor small {\n  color: #475569;\n}\n\n.club-site.theme-us-academy .club-header-sponsor img {\n  border-color: #cbd5e1;\n}\n\n.club-site.theme-us-academy .club-hero {\n  min-height: 470px;\n  align-items: center;\n}\n\n.club-site.theme-us-academy .club-hero-overlay {\n  background: linear-gradient(90deg, rgba(10, 15, 30, 0.88) 0%, rgba(10, 15, 30, 0.45) 65%, rgba(10, 15, 30, 0.2) 100%);\n}\n\n.club-site.theme-us-academy .club-hero h2 {\n  font-style: italic;\n  font-weight: 800;\n}\n\n.us-stats-bar {\n  background: var(--club-primary);\n  color: #fff;\n  padding: 20px 0;\n}\n\n.us-stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  text-align: center;\n}\n\n@media (max-width: 680px) {\n  .us-stats-grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n.us-stat strong {\n  display: block;\n  font-family: var(--club-heading-font);\n  font-size: 34px;\n  line-height: 1;\n  color: var(--club-accent);\n}\n\n.us-stat span {\n  font-size: 12px;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  opacity: 0.92;\n}\n\n/* 3. Indie Grassroots & Semi-Pro */\n.club-site.theme-indie-grassroots {\n  --club-bg: #111418;\n  --club-surface: #1a1f26;\n  --club-text: #f1f5f9;\n  --club-muted: #98a2b0;\n  --club-border: #2c3542;\n  --club-radius: 2px;\n  --club-heading-font: 'Barlow Condensed', sans-serif;\n}\n\n.club-site.theme-indie-grassroots .club-header {\n  background: #0b0d10;\n}\n\n.club-site.theme-indie-grassroots .club-hero {\n  min-height: 450px;\n}\n\n.club-site.theme-indie-grassroots .club-hero-overlay {\n  background: linear-gradient(160deg, rgba(15, 20, 25, 0.35) 0%, rgba(15, 20, 25, 0.94) 85%);\n}\n\n.club-site.theme-indie-grassroots .league-table th {\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.club-site.theme-indie-grassroots .sponsors-section {\n  background: #151a20;\n}\n\n.club-site.theme-indie-grassroots .main-sponsor-board {\n  background: #e5e7eb;\n  border-color: #334155;\n}\n\n/* ==========================================================================\n   MODALS (NEWSLETTER POPUP & ARTICLE READER)\n   ========================================================================== */\n.club-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 1200;\n  background: rgba(10, 12, 16, 0.78);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n\n.club-modal-card {\n  position: relative;\n  background: #ffffff;\n  color: #111827;\n  width: 100%;\n  max-width: 460px;\n  border: 2px solid #111827;\n  overflow: hidden;\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);\n}\n\n.club-modal-close {\n  position: absolute;\n  top: 8px;\n  right: 10px;\n  width: 30px;\n  height: 30px;\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  background: rgba(0, 0, 0, 0.55);\n  color: #fff;\n  font-size: 20px;\n  line-height: 1;\n  cursor: pointer;\n  z-index: 5;\n}\n\n.newsletter-modal-head {\n  background: var(--club-primary, #b91c1c);\n  color: #fff;\n  padding: 24px 22px 18px;\n  text-align: center;\n  border-bottom: 4px solid var(--club-accent, #facc15);\n}\n\n.newsletter-modal-crest {\n  width: 60px;\n  height: 60px;\n  margin: 0 auto 10px;\n}\n\n.newsletter-modal-crest svg,\n.newsletter-modal-crest img {\n  width: 100%;\n  height: 100%;\n}\n\n.newsletter-modal-head h3 {\n  margin: 0 0 4px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 24px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n\n.newsletter-modal-head p {\n  margin: 0;\n  font-size: 13px;\n  opacity: 0.92;\n}\n\n.newsletter-modal-body {\n  padding: 20px 22px 22px;\n}\n\n.newsletter-form input[type=\"email\"] {\n  width: 100%;\n  padding: 11px 12px;\n  border: 1.5px solid #cbd5e1;\n  font-size: 14px;\n  margin-bottom: 12px;\n}\n\n.newsletter-check {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 12.5px;\n  color: #475569;\n  margin-bottom: 15px;\n  cursor: pointer;\n}\n\n.newsletter-submit-btn {\n  width: 100%;\n  background: var(--club-secondary, #111827);\n  color: #fff;\n  border: none;\n  padding: 12px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 15.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  cursor: pointer;\n}\n\n.newsletter-dismiss {\n  display: block;\n  width: 100%;\n  margin-top: 10px;\n  background: none;\n  border: none;\n  color: #64748b;\n  font-size: 12px;\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.newsletter-success {\n  text-align: center;\n  padding: 8px 0;\n}\n\n.newsletter-success h4 {\n  margin: 0 0 6px;\n  color: #111827;\n  font-family: 'Oswald', sans-serif;\n  font-size: 20px;\n  text-transform: uppercase;\n}\n\n/* Article Modal */\n.article-modal-card {\n  max-width: 640px;\n}\n\n.article-modal-img {\n  width: 100%;\n  max-height: 260px;\n  object-fit: cover;\n  display: block;\n}\n\n.article-modal-body {\n  padding: 20px 24px 24px;\n}\n\n.article-modal-tag {\n  display: inline-block;\n  background: #111827;\n  color: #fff;\n  font-size: 10.5px;\n  font-weight: 800;\n  padding: 3px 9px;\n  margin-bottom: 8px;\n}\n\n.article-modal-body h2 {\n  margin: 0 0 6px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 25px;\n  line-height: 1.15;\n}\n\n.article-modal-meta {\n  font-size: 12px;\n  color: #64748b;\n  text-transform: uppercase;\n  margin-bottom: 14px;\n}\n\n.article-modal-content p {\n  margin: 0 0 12px;\n  font-size: 14.5px;\n  line-height: 1.65;\n  color: #334155;\n}\n";

/* ---------- 1. PRESETS & SPONSOR ASSETS ---------- */

const STOCK_PHOTOS = [
  { id: 'night',  src: 'assets/night-pitch.jpg',      label: '3G Floodlit Pitch' },
  { id: 'duel',   src: 'assets/blue-orange-duel.jpg', label: 'Matchday Duel' },
  { id: 'rain',   src: 'assets/ball-rain.jpg',        label: 'Wet Turf Kickoff' },
  { id: 'tackle', src: 'assets/tackle-action.jpg',    label: 'Touchline Tackle' },
  { id: 'red10',  src: 'assets/red-kick.jpg',         label: 'No. 10 Strike' }
];

const COLOR_PRESETS = [
  { id: 'carmarthen',   name: 'Carmarthen Crimson',   desc: 'Non-League Red / Black',   primary: '#b91c1c', secondary: '#111827', accent: '#facc15' },
  { id: 'cedar',        name: 'Cedar Forest',         desc: 'Academy Green / Charcoal', primary: '#15803d', secondary: '#0f172a', accent: '#86efac' },
  { id: 'independence', name: 'Independence Royal',   desc: 'Community Blue / Navy',    primary: '#1d4ed8', secondary: '#0f172a', accent: '#ef4444' },
  { id: 'charlotte',    name: 'Charlotte Navy',       desc: 'Deep Navy / Orange',       primary: '#1e3a8a', secondary: '#0b132b', accent: '#f97316' },
  { id: 'claret',       name: 'Claret & Sky',         desc: 'Parish Heritage',          primary: '#7f1d1d', secondary: '#1e293b', accent: '#38bdf8' },
  { id: 'wasp',         name: 'Black & Amber',        desc: 'Industrial Stripes',       primary: '#d97706', secondary: '#111111', accent: '#fde047' },
  { id: 'nomade',       name: 'Nomade Monochrome',    desc: 'Urban Grassroots',         primary: '#059669', secondary: '#111827', accent: '#ffffff' },
  { id: 'bigfoot',      name: 'Bigfoot Pine & Rust',  desc: 'Pacific Semi-Pro',         primary: '#166534', secondary: '#1c1917', accent: '#ea580c' }
];

const CREST_SHAPES = [
  { id: 'roundel', label: 'Roundel' },
  { id: 'shield',  label: 'Heritage Shield' },
  { id: 'modern',  label: 'Pentagon Shield' },
  { id: 'laurel',  label: 'Laurel Wreath' },
  { id: 'diamond', label: 'Diamond Patch' },
  { id: 'ribbon',  label: 'Shield & Ribbon' }
];

const CREST_PATTERNS = [
  { id: 'solid',    label: 'Solid' },
  { id: 'stripes',  label: 'Vertical Stripes' },
  { id: 'hoops',    label: 'Hoops' },
  { id: 'sash',     label: 'Diagonal Sash' },
  { id: 'quarters', label: 'Quarters' }
];

const CREST_ICONS = [
  { id: 'ball',     label: 'Football' },
  { id: 'eagle',    label: 'Eagle' },
  { id: 'crown',    label: 'Crown' },
  { id: 'pine',     label: 'Pine Tree' },
  { id: 'stars',    label: 'Three Stars' },
  { id: 'cross',    label: 'Cross' },
  { id: 'initials', label: 'Club Initials' }
];

const STYLE_LABELS = {
  'non-league':       'UK Non-League Classic',
  'us-academy':       'US Community & Academy',
  'indie-grassroots': 'Indie Grassroots & Semi-Pro'
};

const RANDOM_POOLS = {
  uk: {
    names: ['Westbrook Town AFC', 'Lower Ditchley Athletic', 'Brampton Rovers FC', 'Pen-y-Bont Wanderers', 'Redbridge Rangers FC', 'Alderford United', 'Millbrook Borough AFC'],
    nicknames: ['The Robins', 'The Millers', 'The Mudlarks', 'The Brickies', 'The Townsmen'],
    grounds: ['Mill Lane Recreation Ground', 'Station Road Park', 'The Memorial Playing Fields', 'Old Brewery Meadow', 'Council Pitch No. 2'],
    leagues: ['Mid-County Division Two South', 'Western Counties Premier', 'Regional Senior League Div. 1', 'Shire Combination East'],
    mottos: ['Official Club Website — Rain or Shine', 'Pride of the Parish Since Day One', 'Non-League Football in the Heart of the Town']
  },
  us: {
    names: ['Cedar Valley Stars SC', 'Tri-County Eagles FC', 'Piedmont Independence SC', 'Oakridge United FC', 'Blue Ridge Rapids SC', 'Metro Harbor Athletic'],
    nicknames: ['The Eagles', 'The Stars', 'The Pioneers', 'The Oaks', 'The Rapids'],
    grounds: ['Eastside Sports Complex Field 4', 'Memorial High Turf Stadium', 'Civic Park Athletic Fields', 'County Regional Soccer Complex'],
    leagues: ['Mid-Atlantic Semi-Pro Division', 'Regional Amateur Premier League', 'Tri-State Community Conference', 'Metro Adult & Youth Premier'],
    mottos: ['Youth Development & Senior Competition', 'Community Club • Fall & Spring Registration Open', 'One Club. Every Weekend.']
  },
  indie: {
    names: ['Bigfoot Valley FC', 'FC Nomade Athletic', 'Timberline Rovers FC', 'Eastside Concrete FC', 'Midnight Astro FC', 'Cascadia Grassroots SC'],
    nicknames: ['The Sasquatch', 'The Nomads', 'The Night Owls', 'The Concrete', 'The Outlaws'],
    grounds: ['Riverside 3G Floodlit Cage', 'Harborfront Municipal Turf', 'Old Mill Commons Pitch 1', 'Central Park North Astro'],
    leagues: ['Metro Sunday League Div. 2', 'City Independent Football League', 'Prefectural Amateur Division 3', 'Pacific Grassroots Conference'],
    mottos: ['Independent Local Football • Est. Locally', 'Open Training Tuesdays on the 3G', 'Built by Locals, Backed by the Neighbourhood']
  }
};

const MAIN_SPONSORS = [
  {
    name: "Dave's Plumbing & Heating",
    tagline: "24/7 Emergency Boilers, Burst Pipes & Bathroom Fitting — Ask for Dave.",
    phone: "01234 555-PIPE",
    img: "assets/sponsors/sponsor-daves-plumbing.jpg"
  },
  {
    name: "B&K Scaffolding & Plant Hire",
    tagline: "Domestic & Commercial Scaffolding Across the County — Free Quotes.",
    phone: "01234 555-SCAFF",
    img: "assets/sponsors/sponsor-bk-scaffolding.jpg"
  },
  {
    name: "Mick's Auto, Tyres & MOT Centre",
    tagline: "Brakes, Exhausts & Servicing — Show Match Programme for 10% Off.",
    phone: "01234 555-TYRE",
    img: "assets/sponsors/sponsor-micks-tyres.jpg"
  }
];

const LOCAL_SPONSORS = [
  {
    name: "O'Malley & Sons Roofing",
    role: "Away Kit Sponsor",
    img: "assets/sponsors/sponsor-omalley-roofing.jpg",
    extraClass: ""
  },
  {
    name: "Kebab King High Street",
    role: "Man of the Match",
    img: "assets/sponsors/sponsor-kebab-king.jpg",
    extraClass: "is-crusty"
  },
  {
    name: "The Crown & Anchor Pub",
    role: "Clubhouse Partner",
    img: "assets/sponsors/sponsor-crown-anchor.jpg",
    extraClass: ""
  },
  {
    name: "Sparky's Electrical Ltd",
    role: "Floodlight Partner",
    img: "assets/sponsors/sponsor-sparkys.jpg",
    extraClass: "is-crusty is-bad-crop"
  },
  {
    name: "Trim & Proper Barbers",
    role: "Matchball Sponsor",
    img: "assets/sponsors/sponsor-trim-barbers.jpg",
    extraClass: ""
  },
  {
    name: "Valley Skip & Van Hire",
    role: "Youth Kit Sponsor",
    img: "assets/sponsors/sponsor-valley-skip.jpg",
    extraClass: "is-crusty is-bad-crop"
  },
  {
    name: "Golden Wok Takeaway",
    role: "Dugout Sponsor",
    img: "assets/sponsors/sponsor-golden-wok.jpg",
    extraClass: "is-crusty"
  },
  {
    name: "Pete's Carpet & Flooring",
    role: "Perimeter Board",
    img: "assets/sponsors/sponsor-petes-carpets.jpg",
    extraClass: "is-crusty"
  }
];

/* ---------- 2. STATE ---------- */

const state = {
  clubName: 'Westbrook Town AFC',
  nickname: 'The Robins',
  founded: '1974',
  ground: 'Mill Lane Recreation Ground',
  league: 'Mid-County Division Two South',
  motto: 'Official Website of Westbrook Town AFC — Est. 1974',
  colorPresetId: 'carmarthen',
  primary: '#b91c1c',
  secondary: '#111827',
  accent: '#facc15',
  style: 'non-league',
  heroPhotoIndex: 0,
  crestMode: 'preset',
  crestShape: 'roundel',
  crestPattern: 'stripes',
  crestIcon: 'ball',
  uploadedCrestDataUrl: null,
  uploadFrame: true,
  mainSponsorIndex: 0,
  popupTimer: null,
  articlesCache: []
};

let svgUidCounter = 0;

/* ---------- 3. UTILITIES ---------- */

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getInitials(name) {
  const words = (name || 'FC').trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.slice(0, 3).map(w => w[0].toUpperCase()).join('');
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function slugify(str) {
  return (str || 'football-club').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'football-club';
}

/* ---------- 4. SVG CREST & MERCH GENERATORS ---------- */

function renderCrestMarkup(customSizeClass = '') {
  if (state.crestMode === 'upload' && state.uploadedCrestDataUrl) {
    const frameClass = state.uploadFrame ? 'uploaded-crest-framed' : '';
    return `<img src="${state.uploadedCrestDataUrl}" alt="${escapeHtml(state.clubName)} Crest" class="uploaded-crest-img ${frameClass} ${customSizeClass}" />`;
  }
  return renderClubCrestSVG({
    name: state.clubName,
    founded: state.founded,
    primary: state.primary,
    secondary: state.secondary,
    accent: state.accent,
    shape: state.crestShape,
    pattern: state.crestPattern,
    icon: state.crestIcon
  });
}

function getCenterIconSVG(iconId, accent, initials) {
  switch (iconId) {
    case 'ball':
      return `
        <g transform="translate(100,100)">
          <circle r="24" fill="#ffffff" stroke="#111827" stroke-width="2.5"/>
          <polygon points="0,-10 9.5,-3 6,8 -6,8 -9.5,-3" fill="#111827"/>
          <line x1="0" y1="-10" x2="0" y2="-24" stroke="#111827" stroke-width="2.2"/>
          <line x1="9.5" y1="-3" x2="22" y2="-8" stroke="#111827" stroke-width="2.2"/>
          <line x1="6" y1="8" x2="15" y2="19" stroke="#111827" stroke-width="2.2"/>
          <line x1="-6" y1="8" x2="-15" y2="19" stroke="#111827" stroke-width="2.2"/>
          <line x1="-9.5" y1="-3" x2="-22" y2="-8" stroke="#111827" stroke-width="2.2"/>
        </g>`;
    case 'eagle':
      return `
        <g transform="translate(100,102)" fill="${accent}" stroke="#111827" stroke-width="2" stroke-linejoin="round">
          <path d="M0,-26 L6,-16 L32,-22 L20,-4 L28,4 L10,4 L14,22 L0,14 L-14,22 L-10,4 L-28,4 L-20,-4 L-32,-22 L-6,-16 Z"/>
          <circle cx="0" cy="-14" r="3" fill="#111827"/>
        </g>`;
    case 'crown':
      return `
        <g transform="translate(100,104)" fill="${accent}" stroke="#111827" stroke-width="2.5" stroke-linejoin="round">
          <path d="M-28,14 L-32,-14 L-14,0 L0,-22 L14,0 L32,-14 L28,14 Z"/>
          <rect x="-28" y="14" width="56" height="8" rx="2"/>
        </g>`;
    case 'pine':
      return `
        <g transform="translate(100,100)" fill="#ffffff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round">
          <polygon points="0,-32 18,-8 8,-8 24,10 10,10 26,24 -26,24 -10,10 -24,10 -8,-8 -18,-8"/>
          <rect x="-5" y="24" width="10" height="10" fill="${accent}"/>
        </g>`;
    case 'stars':
      return `
        <g fill="${accent}" stroke="#111827" stroke-width="2">
          <polygon points="100,72 104,84 117,84 107,91 111,103 100,96 89,103 93,91 83,84 96,84"/>
          <polygon points="72,96 75,105 85,105 77,111 80,120 72,114 64,120 67,111 59,105 69,105"/>
          <polygon points="128,96 131,105 141,105 133,111 136,120 128,114 120,120 123,111 115,105 125,105"/>
        </g>`;
    case 'cross':
      return `
        <g fill="#ffffff" stroke="#111827" stroke-width="2.5">
          <path d="M90,66 H110 V90 H134 V110 H110 V134 H90 V110 H66 V90 H90 Z"/>
          <circle cx="100" cy="100" r="8" fill="${accent}"/>
        </g>`;
    case 'initials':
    default:
      return `
        <g>
          <rect x="64" y="79" width="72" height="42" rx="4" fill="rgba(17,24,39,0.8)" stroke="${accent}" stroke-width="2.5"/>
          <text x="100" y="109" text-anchor="middle" fill="#ffffff" font-family="Oswald, Impact, sans-serif" font-size="28" font-weight="700" letter-spacing="2">${escapeHtml(initials)}</text>
        </g>`;
  }
}

function getPatternRectsSVG(patternId, primary, secondary, accent) {
  switch (patternId) {
    case 'stripes':
      return `
        <rect x="0" y="0" width="200" height="200" fill="${primary}"/>
        <rect x="28" y="0" width="24" height="200" fill="${secondary}"/>
        <rect x="76" y="0" width="24" height="200" fill="${secondary}"/>
        <rect x="124" y="0" width="24" height="200" fill="${secondary}"/>
        <rect x="172" y="0" width="24" height="200" fill="${secondary}"/>`;
    case 'hoops':
      return `
        <rect x="0" y="0" width="200" height="200" fill="${primary}"/>
        <rect x="0" y="32" width="200" height="24" fill="${secondary}"/>
        <rect x="0" y="88" width="200" height="24" fill="${secondary}"/>
        <rect x="0" y="144" width="200" height="24" fill="${secondary}"/>`;
    case 'sash':
      return `
        <rect x="0" y="0" width="200" height="200" fill="${primary}"/>
        <polygon points="-20,165 165,-20 220,35 35,220" fill="${secondary}"/>
        <polygon points="-20,174 174,-20 183,-11 -11,183" fill="${accent}"/>`;
    case 'quarters':
      return `
        <rect x="0" y="0" width="100" height="100" fill="${primary}"/>
        <rect x="100" y="0" width="100" height="100" fill="${secondary}"/>
        <rect x="0" y="100" width="100" height="100" fill="${secondary}"/>
        <rect x="100" y="100" width="100" height="100" fill="${primary}"/>`;
    case 'solid':
    default:
      return `<rect x="0" y="0" width="200" height="200" fill="${primary}"/>`;
  }
}

function renderClubCrestSVG({ name, founded, primary, secondary, accent, shape, pattern, icon }) {
  const uid = `crest_${++svgUidCounter}`;
  const initials = getInitials(name);
  const shortTop = (name || 'FOOTBALL CLUB').toUpperCase().slice(0, 18);
  const estText = `EST. ${escapeHtml(founded || '1974')}`;
  const pat = getPatternRectsSVG(pattern, primary, secondary, accent);
  const motif = getCenterIconSVG(icon, accent, initials);

  if (shape === 'roundel') {
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
        <defs>
          <clipPath id="${uid}_inner"><circle cx="100" cy="100" r="64"/></clipPath>
          <path id="${uid}_topArc" d="M 28,100 A 72,72 0 1,1 172,100"/>
        </defs>
        <circle cx="100" cy="100" r="94" fill="${secondary}" stroke="${accent}" stroke-width="5"/>
        <circle cx="100" cy="100" r="66" fill="${accent}"/>
        <g clip-path="url(#${uid}_inner)">${pat}</g>
        <circle cx="100" cy="100" r="64" fill="none" stroke="${accent}" stroke-width="3"/>
        ${motif}
        <text fill="#ffffff" font-family="Oswald, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.8">
          <textPath href="#${uid}_topArc" startOffset="50%" text-anchor="middle">${escapeHtml(shortTop)}</textPath>
        </text>
        <text x="100" y="182" text-anchor="middle" fill="${accent}" font-family="Oswald, sans-serif" font-size="12.5" font-weight="700" letter-spacing="1.6">${estText}</text>
      </svg>`;
  }

  if (shape === 'modern') {
    const pathD = 'M 100 10 L 178 36 L 166 132 L 100 190 L 34 132 L 22 36 Z';
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
        <defs><clipPath id="${uid}_clip"><path d="${pathD}"/></clipPath></defs>
        <g clip-path="url(#${uid}_clip)">
          ${pat}
          <rect x="0" y="10" width="200" height="44" fill="${secondary}"/>
        </g>
        <path d="${pathD}" fill="none" stroke="${accent}" stroke-width="7" stroke-linejoin="round"/>
        <line x1="25" y1="54" x2="175" y2="54" stroke="${accent}" stroke-width="3"/>
        <text x="100" y="42" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="14" font-weight="700" letter-spacing="1.2">${escapeHtml(shortTop.slice(0, 14))}</text>
        <g transform="translate(0, 12)">${motif}</g>
        <text x="100" y="168" text-anchor="middle" fill="${accent}" font-family="Oswald, sans-serif" font-size="12" font-weight="700">${estText}</text>
      </svg>`;
  }

  if (shape === 'laurel') {
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
        <defs><clipPath id="${uid}_clip"><circle cx="100" cy="96" r="56"/></clipPath></defs>
        <path d="M 48 158 C 16 126 16 62 52 34" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-dasharray="9 7"/>
        <path d="M 152 158 C 184 126 184 62 148 34" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round" stroke-dasharray="9 7"/>
        <circle cx="100" cy="96" r="60" fill="${secondary}" stroke="${accent}" stroke-width="4"/>
        <g clip-path="url(#${uid}_clip)">${pat}</g>
        <g transform="translate(0, -4)">${motif}</g>
        <rect x="34" y="156" width="132" height="26" rx="4" fill="${secondary}" stroke="${accent}" stroke-width="2.5"/>
        <text x="100" y="174" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="12.5" font-weight="700" letter-spacing="1">${escapeHtml(shortTop.slice(0, 15))}</text>
      </svg>`;
  }

  if (shape === 'diamond') {
    const pathD = 'M 100 10 L 188 100 L 100 190 L 12 100 Z';
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
        <defs><clipPath id="${uid}_clip"><path d="${pathD}"/></clipPath></defs>
        <g clip-path="url(#${uid}_clip)">${pat}</g>
        <path d="${pathD}" fill="none" stroke="${accent}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M 100 22 L 176 100 L 100 178 L 24 100 Z" fill="none" stroke="#ffffff" stroke-width="2"/>
        ${motif}
        <text x="100" y="158" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="11.5" font-weight="700">${escapeHtml(founded || '1974')}</text>
      </svg>`;
  }

  if (shape === 'ribbon') {
    const pathD = 'M 38 22 H 162 V 96 C 162 142 134 166 100 178 C 66 166 38 142 38 96 Z';
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
        <defs><clipPath id="${uid}_clip"><path d="${pathD}"/></clipPath></defs>
        <g clip-path="url(#${uid}_clip)">${pat}</g>
        <path d="${pathD}" fill="none" stroke="${accent}" stroke-width="6"/>
        <g transform="translate(0, -10)">${motif}</g>
        <polygon points="14,142 186,142 174,162 186,180 14,180 26,162" fill="${secondary}" stroke="${accent}" stroke-width="2.5"/>
        <text x="100" y="166" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="13" font-weight="700" letter-spacing="1">${escapeHtml(shortTop.slice(0, 16))}</text>
      </svg>`;
  }

  const shieldD = 'M 30 18 H 170 V 98 C 170 146 138 176 100 190 C 62 176 30 146 30 98 Z';
  return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(name)} Crest">
      <defs><clipPath id="${uid}_clip"><path d="${shieldD}"/></clipPath></defs>
      <g clip-path="url(#${uid}_clip)">
        ${pat}
        <rect x="0" y="18" width="200" height="36" fill="${secondary}"/>
      </g>
      <path d="${shieldD}" fill="none" stroke="${accent}" stroke-width="7"/>
      <line x1="30" y1="54" x2="170" y2="54" stroke="${accent}" stroke-width="3"/>
      <text x="100" y="42" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.2">${escapeHtml(shortTop.slice(0, 15))}</text>
      <g transform="translate(0, 12)">${motif}</g>
      <text x="100" y="168" text-anchor="middle" fill="${accent}" font-family="Oswald, sans-serif" font-size="11.5" font-weight="700">${estText}</text>
    </svg>`;
}

function renderOpponentCrestSVG(name, c1, c2) {
  const abbr = getInitials(name);
  return `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 10 H84 V52 C84 74 68 88 50 94 C32 88 16 74 16 52 Z" fill="${c1}" stroke="#ffffff" stroke-width="5"/>
      <rect x="19" y="13" width="31" height="75" fill="${c2}" opacity="0.45"/>
      <text x="50" y="59" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="24" font-weight="700">${escapeHtml(abbr)}</text>
    </svg>`;
}

function renderMerchSVG(type, primary, secondary, accent, initials, sponsorShort) {
  if (type === 'shirt') {
    return `
      <svg width="130" height="130" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 20 L56 14 C62 24 78 24 84 14 L100 20 L126 44 L112 62 L98 52 L98 122 L42 122 L42 52 L28 62 L14 44 Z" fill="${primary}" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
        <rect x="55" y="22" width="10" height="98" fill="${secondary}" opacity="0.85"/>
        <rect x="75" y="22" width="10" height="98" fill="${secondary}" opacity="0.85"/>
        <rect x="46" y="64" width="48" height="16" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
        <text x="70" y="75" text-anchor="middle" fill="#1e3a8a" font-family="Oswald, sans-serif" font-size="8" font-weight="700">${escapeHtml(sponsorShort)}</text>
        <circle cx="84" cy="44" r="7" fill="${accent}" stroke="#111827" stroke-width="1.5"/>
      </svg>`;
  }
  if (type === 'scarf') {
    return `
      <svg width="145" height="120" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="42" width="128" height="36" fill="${primary}" stroke="#111827" stroke-width="3"/>
        <rect x="34" y="42" width="14" height="36" fill="${secondary}"/>
        <rect x="112" y="42" width="14" height="36" fill="${secondary}"/>
        <rect x="48" y="42" width="6" height="36" fill="${accent}"/>
        <rect x="106" y="42" width="6" height="36" fill="${accent}"/>
        <text x="80" y="65" text-anchor="middle" fill="#ffffff" font-family="Oswald, sans-serif" font-size="14" font-weight="700" letter-spacing="1.5">${escapeHtml(initials)} FC</text>
        <line x1="8" y1="47" x2="16" y2="47" stroke="${accent}" stroke-width="3"/>
        <line x1="8" y1="56" x2="16" y2="56" stroke="#ffffff" stroke-width="3"/>
        <line x1="8" y1="65" x2="16" y2="65" stroke="${accent}" stroke-width="3"/>
        <line x1="8" y1="74" x2="16" y2="74" stroke="#ffffff" stroke-width="3"/>
        <line x1="144" y1="47" x2="152" y2="47" stroke="${accent}" stroke-width="3"/>
        <line x1="144" y1="56" x2="152" y2="56" stroke="#ffffff" stroke-width="3"/>
        <line x1="144" y1="65" x2="152" y2="65" stroke="${accent}" stroke-width="3"/>
        <line x1="144" y1="74" x2="152" y2="74" stroke="#ffffff" stroke-width="3"/>
      </svg>`;
  }
  return `
    <svg width="130" height="130" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
      <circle cx="70" cy="24" r="10" fill="${accent}" stroke="#111827" stroke-width="2.5"/>
      <path d="M30 88 C30 44 110 44 110 88 Z" fill="${secondary}" stroke="#111827" stroke-width="3"/>
      <rect x="24" y="84" width="92" height="28" rx="4" fill="${primary}" stroke="#111827" stroke-width="3"/>
      <rect x="55" y="90" width="30" height="16" fill="${accent}" stroke="#111827" stroke-width="1.5"/>
      <text x="70" y="102" text-anchor="middle" fill="#111827" font-family="Oswald, sans-serif" font-size="10" font-weight="700">${escapeHtml(initials)}</text>
    </svg>`;
}

/* ---------- 5. DYNAMIC CONTENT GENERATORS ---------- */

function getRegionalContext() {
  if (state.style === 'us-academy') {
    return {
      currency: '$',
      admission: '$8 Adults / Kids in Club Jersey FREE',
      rivals: [
        { name: 'Tri-County Rovers SC', c1: '#047857', c2: '#064e3b' },
        { name: 'Oakridge Athletic FC', c1: '#7c2d12', c2: '#431407' },
        { name: 'Valley Forge United',  c1: '#1d4ed8', c2: '#1e3a8a' },
        { name: 'Cedar Creek City',     c1: '#6d28d9', c2: '#4c1d95' },
        { name: 'Harborview Rapids',    c1: '#0369a1', c2: '#0c4a6e' },
        { name: 'Northside Metro SC',   c1: '#be123c', c2: '#881337' },
        { name: 'Summit County FC',     c1: '#374151', c2: '#111827' }
      ],
      ticker: `REGISTRATION: FALL 2026 TRYOUTS NOW OPEN FOR U9-U19 &amp; SENIOR SQUADS // FREE COMMUNITY CLINIC THIS SATURDAY AT ${escapeHtml(state.ground.toUpperCase())}`,
      popupTitle: 'SUBSCRIBE TO CLUB UPDATES',
      popupSub: `Receive tryout schedules, weekend fixture lists, and field closure alerts from ${escapeHtml(state.clubName)}.`,
      popupCheck: 'Include youth coaching &amp; weekend field volunteer notices'
    };
  }
  if (state.style === 'indie-grassroots') {
    return {
      currency: '$',
      admission: 'Free Entry / Donation Bucket at Gate',
      rivals: [
        { name: 'FC Riverside Concrete', c1: '#0f766e', c2: '#134e4a' },
        { name: 'Eastside Wanderers',    c1: '#b45309', c2: '#78350f' },
        { name: 'Old Mill Athletic',     c1: '#4338ca', c2: '#312e81' },
        { name: 'Harbor Nomads FC',      c1: '#be185d', c2: '#831843' },
        { name: 'Pinehurst Rovers',      c1: '#15803d', c2: '#14532d' },
        { name: 'Station Road 09',       c1: '#334155', c2: '#0f172a' },
        { name: 'Docklands United',      c1: '#b91c1c', c2: '#7f1d1d' }
      ],
      ticker: `OPEN TRAINING: TUESDAYS 7:30 PM ON THE 3G ASTRO // NEW PLAYERS &amp; GOALKEEPERS WELCOME // POST-MATCH AT THE CROWN &amp; ANCHOR`,
      popupTitle: 'MATCHDAY &amp; FIXTURE ALERTS',
      popupSub: `Weekly kick-off times, pitch changes, open training sessions, and kit restocks from ${escapeHtml(state.clubName)}.`,
      popupCheck: 'Notify me if the Sunday squad needs an extra player or goalkeeper'
    };
  }
  return {
    currency: '£',
    admission: 'Adults £6 / Concessions £4 / Dogs on Leads Welcome',
    rivals: [
      { name: 'Lower Ditchley AFC',  c1: '#1e40af', c2: '#1e3a8a' },
      { name: 'Brampton Rovers',     c1: '#047857', c2: '#064e3b' },
      { name: 'Pen-y-Bont Town',     c1: '#991b1b', c2: '#450a0a' },
      { name: 'Alderford Rangers',   c1: '#b45309', c2: '#451a03' },
      { name: 'Redbridge Athletic',  c1: '#4338ca', c2: '#1e1b4b' },
      { name: 'Millbrook Swifts',    c1: '#374151', c2: '#111827' },
      { name: 'St. Jude Villa FC',   c1: '#7e22ce', c2: '#3b0764' }
    ],
    ticker: `PITCH NOTICE: SATURDAY HOME GAME SUBJECT TO 9:30 AM INSPECTION // CLUBHOUSE BAR &amp; TEA HUT OPEN 1:30 PM // PROGRAMMES £2 (CASH ONLY)`,
    popupTitle: 'CLUB NEWSLETTER &amp; PITCH ALERTS',
    popupSub: `Get pitch inspection updates, matchday squad news, and monthly 100 Club results from ${escapeHtml(state.clubName)}.`,
    popupCheck: 'Contact me regarding matchday volunteer or linesman cover'
  };
}

function buildLeagueTableData(rivals) {
  return [
    { team: rivals[0].name, p: 18, w: 12, d: 3, l: 3, gd: '+18', pts: 39 },
    { team: rivals[1].name, p: 18, w: 11, d: 4, l: 3, gd: '+14', pts: 37 },
    { team: rivals[2].name, p: 17, w: 10, d: 3, l: 4, gd: '+9',  pts: 33 },
    { team: rivals[3].name, p: 18, w: 9,  d: 4, l: 5, gd: '+5',  pts: 31 },
    { team: state.clubName, p: 17, w: 8,  d: 4, l: 5, gd: '+4',  pts: 28, ours: true },
    { team: rivals[4].name, p: 18, w: 7,  d: 5, l: 6, gd: '-2',  pts: 26 },
    { team: rivals[5].name, p: 18, w: 5,  d: 4, l: 9, gd: '-11', pts: 19 },
    { team: rivals[6].name, p: 18, w: 2,  d: 3, l: 13, gd: '-27', pts: 9 }
  ];
}

function buildClubArticles(ctx, sponsor) {
  const rival1 = ctx.rivals[1].name;
  const rival2 = ctx.rivals[4].name;
  return [
    {
      tag: 'MATCH REPORT',
      date: 'Saturday / First Team',
      img: 'assets/blue-orange-duel.jpg',
      title: `Late Equaliser Secures 2-2 Draw Against ${rival1}`,
      excerpt: `${state.nickname} recovered from two goals down in front of 142 supporters at ${state.ground}.`,
      body: [
        `A crowd of 142 turned out at ${state.ground} as ${state.clubName} claimed a hard-earned point against promotion-chasing ${rival1}.`,
        `Trailing 2-0 at the interval, substitute forward Danny reduced the deficit on 64 minutes before centre-half Gaz headed in a near-post corner in the 88th minute.`,
        `Man of the Match, sponsored by Kebab King High Street, was awarded to midfielder Sam.`
      ]
    },
    {
      tag: 'GROUND UPDATE',
      date: 'Wednesday / Facilities',
      img: 'assets/night-pitch.jpg',
      title: `Floodlight Repair Completed Ahead of Tuesday Cup Tie`,
      excerpt: `Tower 3 is back in full operation ahead of our midweek fixture against ${rival2}.`,
      body: [
        `All four floodlight towers at ${state.ground} are fully operational following ballast replacement carried out this week by club partner Sparky's Electrical Ltd.`,
        `Tuesday's cup tie kicks off at 7:45 PM. Turnstiles and the tea bar open at 7:00 PM. Supporters are asked to park considerately along the main road once the gravel lot reaches capacity.`
      ]
    },
    {
      tag: 'SQUAD NOTICE',
      date: 'Monday / Training',
      img: 'assets/ball-rain.jpg',
      title: `Open Training Continues Tuesday — New Players Welcome`,
      excerpt: `First Team, Reserves, and Sunday Veterans sessions run 7:30 PM on the 3G pitch.`,
      body: [
        `${state.clubName} welcomes new players across all senior squads for the remainder of the 2026/27 season, with particular need for cover in goal and at full-back.`,
        `First session is free to attend. Bring astro boots and shin pads; contact the club secretary for details.`
      ]
    },
    {
      tag: 'CLUB MILESTONE',
      date: 'Last Week / First Team',
      img: 'assets/red-kick.jpg',
      title: `Marco Reaches 250 Senior Appearances for ${state.clubName}`,
      excerpt: `The long-serving No. 10 marked his milestone appearance with a direct free kick against ${rival2}.`,
      body: [
        `Congratulations to Marco on reaching 250 competitive appearances for ${state.nickname} since signing in 2016.`,
        `Chairman Bob Henderson presented a commemorative tankard prior to kick-off alongside new training kit supplied by main shirt partner ${sponsor.name}.`
      ]
    }
  ];
}

/* ---------- 6. RENDER FULL CLUB WEBSITE ---------- */

function renderSponsorsSection(sponsor, ctx) {
  const boardsHtml = LOCAL_SPONSORS.map(sp => `
    <div class="sponsor-ad-slot ${sp.extraClass}">
      <div class="sponsor-ad-img-box">
        <img src="${sp.img}" alt="${escapeHtml(sp.name)}" loading="lazy" />
      </div>
      <div class="sponsor-ad-caption">
        <strong>${escapeHtml(sp.name)}</strong>
        <span>${escapeHtml(sp.role)}</span>
      </div>
    </div>
  `).join('');

  return `
    <section id="sponsors" class="sponsors-section">
      <div class="club-container">
        <div class="sponsors-intro">
          <h2>Club Sponsors &amp; Local Partners</h2>
          <p>Supporting ${escapeHtml(state.clubName)} throughout the 2026/27 season</p>
        </div>

        <div class="main-sponsor-board">
          <img src="${sponsor.img}" alt="${escapeHtml(sponsor.name)}" class="main-sponsor-banner-img" />
          <div class="main-sponsor-copy">
            <span>Principal Shirt Sponsor</span>
            <h3>${escapeHtml(sponsor.name)}</h3>
            <p>${escapeHtml(sponsor.tagline)}</p>
            <div class="sp-tel">TEL: ${escapeHtml(sponsor.phone)}</div>
          </div>
        </div>

        <div class="local-sponsors-wall">
          ${boardsHtml}
        </div>

        <div class="sponsor-pitch-cta">
          Pitchside perimeter boards available from <strong>${ctx.currency}150/season</strong> (includes 2 season passes &amp; programme listing).
          Enquiries: <u>sponsors@${slugify(state.clubName)}.club</u>
        </div>
      </div>
    </section>
  `;
}

function renderLeagueTableWidget(rows) {
  const trs = rows.map((r, i) => `
    <tr class="${r.ours ? 'is-our-club' : ''}">
      <td>${i + 1}</td>
      <td>${escapeHtml(r.team)}</td>
      <td>${r.p}</td>
      <td>${r.w}</td>
      <td>${r.gd}</td>
      <td><strong>${r.pts}</strong></td>
    </tr>
  `).join('');

  return `
    <div class="club-widget" id="table">
      <div class="club-widget-head">
        <span>League Table</span>
        <small style="font-size:11px;opacity:0.8">2026/27</small>
      </div>
      <div class="club-widget-body" style="padding:0">
        <table class="league-table">
          <thead>
            <tr><th>#</th><th>Club</th><th>P</th><th>W</th><th>GD</th><th>PTS</th></tr>
          </thead>
          <tbody>${trs}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderNewsletterModalHTML(ctx) {
  return `
    <div id="newsletter-modal" class="club-modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="nl-title">
      <div class="club-modal-card">
        <button type="button" class="club-modal-close" data-close-newsletter aria-label="Close">&times;</button>
        <div class="newsletter-modal-head">
          <div class="newsletter-modal-crest">${renderCrestMarkup()}</div>
          <h3 id="nl-title">${ctx.popupTitle}</h3>
          <p>${ctx.popupSub}</p>
        </div>
        <div class="newsletter-modal-body">
          <form class="newsletter-form" id="club-newsletter-form">
            <input type="email" required placeholder="Email address" />
            <label class="newsletter-check">
              <input type="checkbox" />
              <span>${ctx.popupCheck}</span>
            </label>
            <button type="submit" class="newsletter-submit-btn">Subscribe</button>
            <button type="button" class="newsletter-dismiss" data-close-newsletter>No thanks, continue to website</button>
          </form>
          <div class="newsletter-success hidden" id="club-newsletter-success">
            <h4>Subscribed</h4>
            <p style="font-size:13.5px;color:#475569;margin:0 0 14px">You have been added to the ${escapeHtml(state.clubName)} mailing list.</p>
            <button type="button" class="newsletter-submit-btn" data-close-newsletter>Close</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildClubSiteHTML() {
  const ctx = getRegionalContext();
  const sponsor = MAIN_SPONSORS[state.mainSponsorIndex % MAIN_SPONSORS.length];
  const heroPhoto = STOCK_PHOTOS[state.heroPhotoIndex % STOCK_PHOTOS.length];
  const tableRows = buildLeagueTableData(ctx.rivals);
  const articles = buildClubArticles(ctx, sponsor);
  state.articlesCache = articles;

  const nextRival = ctx.rivals[0];
  const lastRival = ctx.rivals[1];
  const crestMarkup = renderCrestMarkup();
  const initials = getInitials(state.clubName);
  const sponsorShort = sponsor.name.toUpperCase().slice(0, 14);

  const inlineThemeVars = `--club-primary:${state.primary};--club-secondary:${state.secondary};--club-accent:${state.accent};`;

  const newsCards = (list) => list.map((art, idx) => `
    <article class="news-card" data-article-index="${idx}">
      <div class="news-card-img-wrap">
        <img src="${art.img}" alt="${escapeHtml(art.title)}" loading="lazy" />
        <span class="news-badge">${art.tag}</span>
      </div>
      <div class="news-card-body">
        <div class="news-date">${art.date}</div>
        <h3>${art.title}</h3>
        <p>${art.excerpt}</p>
        <span class="news-read-more">Read Report -&gt;</span>
      </div>
    </article>
  `).join('');

  let mainContentHTML = '';

  if (state.style === 'us-academy') {
    mainContentHTML = `
      <div class="us-stats-bar">
        <div class="club-container us-stats-grid">
          <div class="us-stat"><strong>24</strong><span>Youth &amp; Senior Teams</span></div>
          <div class="us-stat"><strong>480+</strong><span>Registered Players</span></div>
          <div class="us-stat"><strong>EST. ${escapeHtml(state.founded)}</strong><span>Serving Our Area</span></div>
          <div class="us-stat"><strong>FALL 2026</strong><span>Tryouts Open</span></div>
        </div>
      </div>

      <section id="programs" class="club-section">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Club Programs &amp; Pathways</h2>
            <span>2026/27 Registration Open</span>
          </div>
          <div class="programs-table-grid">
            <div class="program-track">
              <div>
                <div class="program-track-meta"><span>01 / SENIOR</span><span>AGES 18+</span></div>
                <h3>Men's First Team</h3>
                <p>Competing in the ${escapeHtml(state.league)}. Weekly evening training and competitive weekend fixtures.</p>
              </div>
              <button type="button" class="program-track-btn" data-open-newsletter>TRYOUT INFO -&gt;</button>
            </div>
            <div class="program-track">
              <div>
                <div class="program-track-meta"><span>02 / ACADEMY</span><span>U8 - U19</span></div>
                <h3>Youth Travel Academy</h3>
                <p>Licensed local coaches focusing on technical development, team play, and high school / college prep.</p>
              </div>
              <button type="button" class="program-track-btn" data-open-newsletter>REGISTER NOW -&gt;</button>
            </div>
            <div class="program-track">
              <div>
                <div class="program-track-meta"><span>03 / SENIOR</span><span>AGES 16+</span></div>
                <h3>Women's Premier</h3>
                <p>Senior women's side playing Sunday afternoon matches at ${escapeHtml(state.ground)}.</p>
              </div>
              <button type="button" class="program-track-btn" data-open-newsletter>JOIN SQUAD -&gt;</button>
            </div>
            <div class="program-track">
              <div>
                <div class="program-track-meta"><span>04 / REC</span><span>SUMMER &amp; FALL</span></div>
                <h3>Community Rec &amp; Camps</h3>
                <p>Local neighborhood clinics. Club shirt and ball included courtesy of ${escapeHtml(sponsor.name)}.</p>
              </div>
              <button type="button" class="program-track-btn" data-open-newsletter>VIEW DATES -&gt;</button>
            </div>
          </div>
        </div>
      </section>

      <section id="news" class="club-section club-section-alt">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Club News &amp; Match Reports</h2>
            <span>${escapeHtml(state.ground)}</span>
          </div>
          <div class="two-col-layout">
            <div class="news-grid">${newsCards(articles)}</div>
            <aside>
              ${renderLeagueTableWidget(tableRows)}
              <div class="club-widget">
                <div class="lottery-box">
                  <h4>Fall Tryout Registration</h4>
                  <p>Open evaluations Tuesday &amp; Thursday evenings at ${escapeHtml(state.ground)}.</p>
                  <button type="button" class="club-nav-cta" data-open-newsletter>Sign Up For Alerts</button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  } else if (state.style === 'indie-grassroots') {
    mainContentHTML = `
      <section id="teams" class="club-section">
        <div class="club-container">
          <div class="club-cta-banner" style="margin-bottom:36px">
            <div>
              <h3>Open Training — Players Wanted</h3>
              <p>Tuesdays at 7:30 PM at ${escapeHtml(state.ground)}. First session free. All outfield positions and goalkeepers welcome.</p>
            </div>
            <button type="button" class="club-btn-secondary" data-open-newsletter>Register Interest -&gt;</button>
          </div>

          <div class="section-header-bar">
            <h2>Club Shop</h2>
            <span>Proceeds Fund Pitch Hire &amp; Matchballs</span>
          </div>
          <div class="cards-grid-3">
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('shirt', state.primary, state.secondary, state.accent, initials, sponsorShort)}</div>
              <h3>2026/27 Home Shirt</h3>
              <p>Featuring ${escapeHtml(sponsor.name)} front print. Sizes S to XXL available from the clubhouse.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}38</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:7px 14px;font-size:13px">Pre-Order</button>
              </div>
            </div>
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('scarf', state.primary, state.secondary, state.accent, initials, sponsorShort)}</div>
              <h3>Terrace Bar Scarf</h3>
              <p>Woven acrylic scarf in official club colours. Ideal for midweek cup fixtures.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}14</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:7px 14px;font-size:13px">Order</button>
              </div>
            </div>
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('beanie', state.primary, state.secondary, state.accent, initials, sponsorShort)}</div>
              <h3>Matchday Bobble Beanie</h3>
              <p>Embroidered ${initials} patch on heavy-knit cuff beanie.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}12</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:7px 14px;font-size:13px">Order</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="news" class="club-section club-section-alt">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Match Reports &amp; Dispatches</h2>
            <span>${escapeHtml(state.league)}</span>
          </div>
          <div class="two-col-layout">
            <div class="news-grid">${newsCards(articles)}</div>
            <aside>
              ${renderLeagueTableWidget(tableRows)}
              <div class="club-widget">
                <div class="club-widget-head"><span>Squads &amp; Training</span></div>
                <div class="club-widget-body">
                  <ul class="admission-list">
                    <li><span>Men's First Team</span><strong>Sat 3:00 PM</strong></li>
                    <li><span>Sunday Reserves</span><strong>Sun 10:30 AM</strong></li>
                    <li><span>Over-35s Veterans</span><strong>Sun 2:00 PM</strong></li>
                    <li><span>Open Training</span><strong>Tue 7:30 PM</strong></li>
                    <li><span>Match Fee</span><strong>${ctx.currency}5 / game</strong></li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  } else {
    mainContentHTML = `
      <section id="news" class="club-section">
        <div class="club-container two-col-layout">
          <div>
            <div class="section-header-bar">
              <h2>Latest News &amp; Match Reports</h2>
              <span>${escapeHtml(state.nickname)}</span>
            </div>
            <div class="news-grid">
              ${newsCards(articles)}
            </div>

            <div class="club-widget" style="margin-top:24px" id="ground">
              <div class="club-widget-head"><span>Visiting Supporters — ${escapeHtml(state.ground)}</span></div>
              <div class="club-widget-body" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;align-items:center">
                <img src="assets/tackle-action.jpg" alt="Match action" style="width:100%;display:block" />
                <div>
                  <h4 style="margin:0 0 8px;font-family:var(--club-heading-font);font-size:20px;text-transform:uppercase">Matchday Ground Guide</h4>
                  <p style="margin:0 0 10px;font-size:13.5px;color:var(--club-muted)">
                    Turnstiles and the Clubhouse Bar open 90 minutes before kick-off. Hot pies, tea, coffee, and Bovril are served from the Tea Hut behind the north goal.
                  </p>
                  <p style="margin:0;font-size:13px;color:var(--club-muted)">
                    <strong>Parking:</strong> Free gravel car park (40 spaces). Please do not block the adjacent farm lane. Cash preferred at the gate.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside>
            ${renderLeagueTableWidget(tableRows)}

            <div class="club-widget">
              <div class="club-widget-head"><span>Matchday Admission</span></div>
              <div class="club-widget-body">
                <ul class="admission-list">
                  <li><span>Adults</span><strong>£6.00</strong></li>
                  <li><span>Concessions / OAPs</span><strong>£4.00</strong></li>
                  <li><span>Under 16s</span><strong>FREE</strong></li>
                  <li><span>Printed Programme</span><strong>£2.00</strong></li>
                  <li><span>Half-Time 50/50 Draw</span><strong>£1.00</strong></li>
                  <li><span>Dogs on Leads</span><strong>Welcome</strong></li>
                </ul>
              </div>
            </div>

            <div class="club-widget">
              <div class="lottery-box">
                <h4>Club 100 Lottery</h4>
                <p>£5 per month supports pitch line-marking, kit washing, and floodlight upkeep. Monthly top prize £100.</p>
                <button type="button" class="club-nav-cta" data-open-newsletter>Enter Monthly Draw</button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  return `
    <div class="club-site theme-${state.style}" style="${inlineThemeVars}">
      <div class="club-ticker">${ctx.ticker}</div>

      <header class="club-header">
        <div class="club-container club-header-inner">
          <a href="#top" class="club-identity" id="top">
            <div class="club-logo-box">${crestMarkup}</div>
            <div class="club-title-block">
              <h1>${escapeHtml(state.clubName)}</h1>
              <p>${escapeHtml(state.league)} / Est. ${escapeHtml(state.founded)} / "${escapeHtml(state.nickname)}"</p>
            </div>
          </a>
          <a href="#sponsors" class="club-header-sponsor" title="${escapeHtml(sponsor.name)}">
            <div>
              <small>Principal Sponsor</small>
              <img src="${sponsor.img}" alt="${escapeHtml(sponsor.name)}" />
            </div>
          </a>
        </div>
      </header>

      <nav class="club-nav" aria-label="Club Navigation">
        <div class="club-container club-nav-inner">
          <ul class="club-nav-links">
            <li><a href="#top">Home</a></li>
            <li><a href="#fixtures">Fixtures</a></li>
            <li><a href="#news">News</a></li>
            <li><a href="#table">League Table</a></li>
            <li><a href="#sponsors">Sponsors</a></li>
          </ul>
          <button type="button" class="club-nav-cta" data-open-newsletter>Matchday Alerts</button>
        </div>
      </nav>

      <section class="club-hero" style="background-image:url('${heroPhoto.src}')">
        <div class="club-hero-overlay"></div>
        <div class="club-container club-hero-content">
          <span class="club-hero-tag">${escapeHtml(state.league)} // 2026/27</span>
          <h2>${escapeHtml(state.clubName)} — ${escapeHtml(state.motto)}</h2>
          <p>Home ground: <strong>${escapeHtml(state.ground)}</strong>. ${ctx.admission}.</p>
          <div class="club-hero-actions">
            <a href="#fixtures" class="club-btn-primary">Next Fixture</a>
            <button type="button" class="club-btn-secondary" data-open-newsletter>Subscribe To Updates</button>
          </div>
        </div>
      </section>

      <section id="fixtures" class="match-strip">
        <div class="club-container match-strip-grid">
          <div class="match-box">
            <div>
              <div class="match-box-label">NEXT HOME FIXTURE // SATURDAY 3:00 PM</div>
              <div class="match-teams">
                <span class="match-mini-crest">${crestMarkup}</span>
                <span>${escapeHtml(state.clubName)}</span>
                <span style="opacity:0.6;font-size:15px">VS</span>
                <span class="match-mini-crest">${renderOpponentCrestSVG(nextRival.name, nextRival.c1, nextRival.c2)}</span>
                <span>${escapeHtml(nextRival.name)}</span>
              </div>
              <div class="match-meta-sub">VENUE: ${escapeHtml(state.ground)} // ${ctx.admission}</div>
            </div>
          </div>

          <div class="match-box">
            <div>
              <div class="match-box-label">LAST RESULT // ${escapeHtml(state.league.toUpperCase())}</div>
              <div class="match-teams">
                <span>${escapeHtml(state.clubName)}</span>
                <span class="match-score-pill">2 - 2</span>
                <span>${escapeHtml(lastRival.name)}</span>
              </div>
              <div class="match-meta-sub">SCORERS: Danny (64'), Gaz (88') // ATT: 142 // MOTM: Sam</div>
            </div>
          </div>
        </div>
      </section>

      ${mainContentHTML}

      ${renderSponsorsSection(sponsor, ctx)}

      <footer class="club-footer">
        <div class="club-container">
          <div class="club-footer-grid">
            <div>
              <h4>${escapeHtml(state.clubName)}</h4>
              <p>${escapeHtml(state.motto)}</p>
              <p><strong>Ground:</strong> ${escapeHtml(state.ground)}<br/>
              <strong>League:</strong> ${escapeHtml(state.league)}</p>
            </div>
            <div>
              <h4>Club Committee</h4>
              <ul>
                <li><strong>Chairman:</strong> Bob Henderson</li>
                <li><strong>Club Secretary:</strong> Karen Davies</li>
                <li><strong>First Team Manager:</strong> Terry Hughes</li>
                <li><strong>Email:</strong> secretary@${slugify(state.clubName)}.club</li>
              </ul>
            </div>
            <div>
              <h4>Information</h4>
              <ul>
                <li>Pitch Inspection Updates: Saturdays 9:30 AM</li>
                <li>Clubhouse Bar: Matchdays &amp; Thursday Evenings</li>
                <li><a href="#sponsors" style="color:var(--club-accent)">Club Sponsors &amp; Advertising</a></li>
              </ul>
            </div>
          </div>
          <div class="club-footer-bottom">
            <span>&copy; 2026 ${escapeHtml(state.clubName)} (Est. ${escapeHtml(state.founded)}). All Rights Reserved.</span>
            <span>Affiliated Member Club // Ground Regulations &amp; Safeguarding Policy</span>
          </div>
        </div>
      </footer>

      ${renderNewsletterModalHTML(ctx)}
    </div>
  `;
}

/* ---------- 7. STANDALONE HTML EXPORTER ---------- */

function exportStandaloneHTML() {
  const siteMarkup = buildClubSiteHTML();
  const articlesJson = JSON.stringify(state.articlesCache).replace(/</g, '\\u003c');

  const standaloneDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(state.clubName)} — Official Club Website</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700&family=Inter:wght@400;500;600;700;800&family=Oswald:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    html, body { margin: 0; padding: 0; }
    .hidden { display: none !important; }
    ${EXPORT_SITE_CSS}
  </style>
</head>
<body>
  ${siteMarkup}

  <div id="article-modal" class="club-modal-backdrop hidden" role="dialog" aria-modal="true">
    <div class="club-modal-card article-modal-card">
      <button type="button" class="club-modal-close" id="article-modal-close" aria-label="Close">&times;</button>
      <img id="article-modal-img" src="" alt="" class="article-modal-img" />
      <div class="article-modal-body">
        <span id="article-modal-tag" class="article-modal-tag"></span>
        <h2 id="article-modal-title"></h2>
        <div id="article-modal-meta" class="article-modal-meta"></div>
        <div id="article-modal-content" class="article-modal-content"></div>
      </div>
    </div>
  </div>

  <script>
    (function() {
      const articles = ${articlesJson};
      const nlModal = document.getElementById('newsletter-modal');
      const nlForm = document.getElementById('club-newsletter-form');
      const nlSuccess = document.getElementById('club-newsletter-success');
      const artModal = document.getElementById('article-modal');

      function openNewsletter() {
        if (!nlModal) return;
        nlModal.classList.remove('hidden');
      }
      function closeNewsletter() {
        if (!nlModal) return;
        nlModal.classList.add('hidden');
      }

      setTimeout(openNewsletter, 2200);

      document.querySelectorAll('[data-open-newsletter]').forEach(btn => {
        btn.addEventListener('click', openNewsletter);
      });
      document.querySelectorAll('[data-close-newsletter]').forEach(btn => {
        btn.addEventListener('click', closeNewsletter);
      });
      if (nlModal) {
        nlModal.addEventListener('click', (e) => { if (e.target === nlModal) closeNewsletter(); });
      }
      if (nlForm) {
        nlForm.addEventListener('submit', (e) => {
          e.preventDefault();
          nlForm.classList.add('hidden');
          nlSuccess.classList.remove('hidden');
        });
      }

      document.querySelectorAll('.news-card').forEach(card => {
        card.addEventListener('click', () => {
          const idx = Number(card.getAttribute('data-article-index'));
          const art = articles[idx];
          if (!art) return;
          document.getElementById('article-modal-img').src = art.img;
          document.getElementById('article-modal-tag').textContent = art.tag;
          document.getElementById('article-modal-title').textContent = art.title;
          document.getElementById('article-modal-meta').textContent = art.date;
          document.getElementById('article-modal-content').innerHTML = art.body.map(p => '<p>' + p + '</p>').join('');
          artModal.classList.remove('hidden');
        });
      });

      document.getElementById('article-modal-close').addEventListener('click', () => artModal.classList.add('hidden'));
      artModal.addEventListener('click', (e) => { if (e.target === artModal) artModal.classList.add('hidden'); });
    })();
  </script>
</body>
</html>`;

  // On the web, point photos at this site so the exported file works on its own.
  const exportDoc = location.protocol === 'file:'
    ? standaloneDoc
    : standaloneDoc.replace(/(["'(])assets\//g, `$1${new URL('assets/', location.href).href}`);
  const blob = new Blob([exportDoc], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${slugify(state.clubName)}-website.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- 8. UI WIRING ---------- */

function updateLivePreview() {
  const sponsor = MAIN_SPONSORS[state.mainSponsorIndex % MAIN_SPONSORS.length];
  document.getElementById('live-crest-preview').innerHTML = renderCrestMarkup();
  document.getElementById('live-est').textContent = `EST. ${state.founded || '1974'}`;
  document.getElementById('live-name').textContent = state.clubName || 'Football Club';
  document.getElementById('live-league').textContent = state.league || 'Regional Division';
  document.getElementById('live-style-name').textContent = STYLE_LABELS[state.style];
  document.getElementById('live-ground').textContent = state.ground || 'Local Recreation Ground';
  document.getElementById('live-nickname').textContent = state.nickname || '-';
  document.getElementById('live-sponsor-preview').textContent = sponsor.name;
  document.getElementById('live-sponsor-img').src = sponsor.img;

  document.getElementById('swatch-1').style.background = state.primary;
  document.getElementById('swatch-2').style.background = state.secondary;
  document.getElementById('swatch-3').style.background = state.accent;
  document.getElementById('live-preview-banner').style.backgroundColor = state.secondary;

  document.getElementById('picker-primary').value = state.primary;
  document.getElementById('picker-secondary').value = state.secondary;
  document.getElementById('picker-accent').value = state.accent;
}

function syncBuilderInputsFromState() {
  document.getElementById('input-club-name').value = state.clubName;
  document.getElementById('input-nickname').value = state.nickname;
  document.getElementById('input-founded').value = state.founded;
  document.getElementById('input-ground').value = state.ground;
  document.getElementById('input-league').value = state.league;
  document.getElementById('input-motto').value = state.motto;

  document.querySelectorAll('.color-preset-card').forEach(el => {
    el.classList.toggle('selected', el.dataset.colorId === state.colorPresetId);
  });
  document.querySelectorAll('.template-row').forEach(el => {
    el.classList.toggle('selected', el.dataset.style === state.style);
  });
  document.querySelectorAll('.photo-thumb-btn').forEach((el, idx) => {
    el.classList.toggle('selected', idx === state.heroPhotoIndex);
  });
  document.querySelectorAll('[data-crest-shape]').forEach(el => {
    el.classList.toggle('selected', el.dataset.crestShape === state.crestShape);
  });
  document.querySelectorAll('[data-crest-pattern]').forEach(el => {
    el.classList.toggle('selected', el.dataset.crestPattern === state.crestPattern);
  });
  document.querySelectorAll('[data-crest-icon]').forEach(el => {
    el.classList.toggle('selected', el.dataset.crestIcon === state.crestIcon);
  });
  document.getElementById('tb-color-select').value = state.colorPresetId;

  updateLivePreview();
}

function setStep(stepNum) {
  document.querySelectorAll('.studio-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.step === String(stepNum));
  });
  document.querySelectorAll('.step-panel').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.panel === String(stepNum));
  });
}

function openGeneratedSite(autoShowPopup = true) {
  clearTimeout(state.popupTimer);
  document.getElementById('builder-view').classList.add('hidden');
  document.getElementById('site-view').classList.remove('hidden');

  const root = document.getElementById('generated-site-root');
  root.innerHTML = buildClubSiteHTML();
  window.scrollTo({ top: 0, behavior: 'instant' });

  document.querySelectorAll('[data-switch-style]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.switchStyle === state.style);
  });
  document.getElementById('tb-color-select').value = state.colorPresetId;

  wireGeneratedSiteEvents();

  if (autoShowPopup) {
    state.popupTimer = setTimeout(() => {
      const nlModal = document.getElementById('newsletter-modal');
      if (nlModal) nlModal.classList.remove('hidden');
    }, 2200);
  }
}

function wireGeneratedSiteEvents() {
  const nlModal = document.getElementById('newsletter-modal');
  const nlForm = document.getElementById('club-newsletter-form');
  const nlSuccess = document.getElementById('club-newsletter-success');

  const openNl = () => {
    if (!nlModal) return;
    if (nlForm) nlForm.classList.remove('hidden');
    if (nlSuccess) nlSuccess.classList.add('hidden');
    nlModal.classList.remove('hidden');
  };
  const closeNl = () => {
    if (nlModal) nlModal.classList.add('hidden');
  };

  document.querySelectorAll('[data-open-newsletter]').forEach(btn => {
    btn.addEventListener('click', openNl);
  });
  document.querySelectorAll('[data-close-newsletter]').forEach(btn => {
    btn.addEventListener('click', closeNl);
  });
  if (nlModal) {
    nlModal.addEventListener('click', (e) => { if (e.target === nlModal) closeNl(); });
  }
  if (nlForm) {
    nlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      nlForm.classList.add('hidden');
      nlSuccess.classList.remove('hidden');
    });
  }

  const artModal = document.getElementById('article-modal');
  document.querySelectorAll('.news-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.articleIndex);
      const art = state.articlesCache[idx];
      if (!art) return;
      document.getElementById('article-modal-img').src = art.img;
      document.getElementById('article-modal-tag').textContent = art.tag;
      document.getElementById('article-modal-title').textContent = art.title;
      document.getElementById('article-modal-meta').textContent = art.date;
      document.getElementById('article-modal-content').innerHTML = art.body.map(p => `<p>${p}</p>`).join('');
      artModal.classList.remove('hidden');
    });
  });
}

function applyQuickPreset(region) {
  const pool = RANDOM_POOLS[region];
  state.clubName = pickRandom(pool.names);
  state.nickname = pickRandom(pool.nicknames);
  state.ground = pickRandom(pool.grounds);
  state.league = pickRandom(pool.leagues);
  state.motto = pickRandom(pool.mottos);
  state.founded = String(1920 + Math.floor(Math.random() * 98));
  state.mainSponsorIndex = Math.floor(Math.random() * MAIN_SPONSORS.length);

  if (region === 'uk') {
    state.style = 'non-league';
    const c = pickRandom([COLOR_PRESETS[0], COLOR_PRESETS[4], COLOR_PRESETS[5]]);
    state.colorPresetId = c.id; state.primary = c.primary; state.secondary = c.secondary; state.accent = c.accent;
    state.heroPhotoIndex = 1;
  } else if (region === 'us') {
    state.style = 'us-academy';
    const c = pickRandom([COLOR_PRESETS[1], COLOR_PRESETS[2], COLOR_PRESETS[3]]);
    state.colorPresetId = c.id; state.primary = c.primary; state.secondary = c.secondary; state.accent = c.accent;
    state.heroPhotoIndex = 2;
  } else {
    state.style = 'indie-grassroots';
    const c = pickRandom([COLOR_PRESETS[6], COLOR_PRESETS[7]]);
    state.colorPresetId = c.id; state.primary = c.primary; state.secondary = c.secondary; state.accent = c.accent;
    state.heroPhotoIndex = 0;
  }

  state.crestShape = pickRandom(CREST_SHAPES).id;
  state.crestPattern = pickRandom(CREST_PATTERNS).id;
  state.crestIcon = pickRandom(CREST_ICONS).id;
  syncBuilderInputsFromState();
}

function initBuilderUI() {
  const colorGrid = document.getElementById('color-preset-grid');
  const tbColorSelect = document.getElementById('tb-color-select');
  COLOR_PRESETS.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-preset-card' + (c.id === state.colorPresetId ? ' selected' : '');
    btn.dataset.colorId = c.id;
    btn.innerHTML = `
      <div class="preset-bars">
        <span style="background:${c.primary}"></span>
        <span style="background:${c.secondary}"></span>
        <span style="background:${c.accent}"></span>
      </div>
      <div class="preset-info">
        <strong>${c.name}</strong>
        <small>${c.desc}</small>
      </div>
    `;
    btn.addEventListener('click', () => {
      state.colorPresetId = c.id;
      state.primary = c.primary;
      state.secondary = c.secondary;
      state.accent = c.accent;
      syncBuilderInputsFromState();
    });
    colorGrid.appendChild(btn);

    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    tbColorSelect.appendChild(opt);
  });

  const photoRow = document.getElementById('hero-photo-row');
  STOCK_PHOTOS.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'photo-thumb-btn' + (idx === state.heroPhotoIndex ? ' selected' : '');
    btn.title = p.label;
    btn.innerHTML = `<img src="${p.src}" alt="${p.label}" />`;
    btn.addEventListener('click', () => {
      state.heroPhotoIndex = idx;
      syncBuilderInputsFromState();
    });
    photoRow.appendChild(btn);
  });

  const shapeGrid = document.getElementById('crest-shape-grid');
  CREST_SHAPES.forEach(s => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill-option';
    b.dataset.crestShape = s.id;
    b.textContent = s.label;
    b.addEventListener('click', () => {
      state.crestShape = s.id;
      syncBuilderInputsFromState();
    });
    shapeGrid.appendChild(b);
  });

  const patGrid = document.getElementById('crest-pattern-grid');
  CREST_PATTERNS.forEach(p => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill-option';
    b.dataset.crestPattern = p.id;
    b.textContent = p.label;
    b.addEventListener('click', () => {
      state.crestPattern = p.id;
      syncBuilderInputsFromState();
    });
    patGrid.appendChild(b);
  });

  const iconGrid = document.getElementById('crest-icon-grid');
  CREST_ICONS.forEach(ic => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'pill-option';
    b.dataset.crestIcon = ic.id;
    b.textContent = ic.label;
    b.addEventListener('click', () => {
      state.crestIcon = ic.id;
      syncBuilderInputsFromState();
    });
    iconGrid.appendChild(b);
  });

  const bindText = (id, key) => {
    document.getElementById(id).addEventListener('input', (e) => {
      state[key] = e.target.value;
      updateLivePreview();
    });
  };
  bindText('input-club-name', 'clubName');
  bindText('input-nickname', 'nickname');
  bindText('input-founded', 'founded');
  bindText('input-ground', 'ground');
  bindText('input-league', 'league');
  bindText('input-motto', 'motto');

  document.getElementById('picker-primary').addEventListener('input', (e) => { state.primary = e.target.value; updateLivePreview(); });
  document.getElementById('picker-secondary').addEventListener('input', (e) => { state.secondary = e.target.value; updateLivePreview(); });
  document.getElementById('picker-accent').addEventListener('input', (e) => { state.accent = e.target.value; updateLivePreview(); });

  document.querySelectorAll('.template-row').forEach(card => {
    card.addEventListener('click', () => {
      state.style = card.dataset.style;
      syncBuilderInputsFromState();
    });
  });

  document.querySelectorAll('.studio-tab').forEach(tab => {
    tab.addEventListener('click', () => setStep(tab.dataset.step));
  });
  document.querySelectorAll('.next-step').forEach(btn => {
    btn.addEventListener('click', () => setStep(btn.dataset.next));
  });
  document.querySelectorAll('.prev-step').forEach(btn => {
    btn.addEventListener('click', () => setStep(btn.dataset.prev));
  });

  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.crestMode = btn.dataset.crestMode;
      document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('crest-preset-controls').classList.toggle('hidden', state.crestMode !== 'preset');
      document.getElementById('crest-upload-controls').classList.toggle('hidden', state.crestMode !== 'upload');
      updateLivePreview();
    });
  });

  const dropzone = document.getElementById('upload-dropzone');
  const fileInput = document.getElementById('input-logo-file');
  const clearBtn = document.getElementById('btn-clear-upload');

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      state.uploadedCrestDataUrl = ev.target.result;
      state.crestMode = 'upload';
      clearBtn.classList.remove('hidden');
      updateLivePreview();
    };
    reader.readAsDataURL(file);
  };

  dropzone.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));
  dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    handleFile(e.dataTransfer.files[0]);
  });

  document.getElementById('check-upload-frame').addEventListener('change', (e) => {
    state.uploadFrame = e.target.checked;
    updateLivePreview();
  });

  clearBtn.addEventListener('click', () => {
    state.uploadedCrestDataUrl = null;
    fileInput.value = '';
    clearBtn.classList.add('hidden');
    updateLivePreview();
  });

  document.getElementById('btn-swap-sponsor-builder').addEventListener('click', () => {
    state.mainSponsorIndex = (state.mainSponsorIndex + 1) % MAIN_SPONSORS.length;
    updateLivePreview();
  });

  document.querySelectorAll('[data-quick]').forEach(btn => {
    btn.addEventListener('click', () => applyQuickPreset(btn.dataset.quick));
  });
  document.getElementById('btn-randomize').addEventListener('click', () => {
    applyQuickPreset(pickRandom(['uk', 'us', 'indie']));
  });
  document.getElementById('btn-random-name').addEventListener('click', () => {
    const allNames = [...RANDOM_POOLS.uk.names, ...RANDOM_POOLS.us.names, ...RANDOM_POOLS.indie.names];
    const allNicks = [...RANDOM_POOLS.uk.nicknames, ...RANDOM_POOLS.us.nicknames, ...RANDOM_POOLS.indie.nicknames];
    state.clubName = pickRandom(allNames);
    state.nickname = pickRandom(allNicks);
    syncBuilderInputsFromState();
  });

  document.getElementById('btn-generate-side').addEventListener('click', () => openGeneratedSite(true));
  document.getElementById('btn-generate-bottom').addEventListener('click', () => openGeneratedSite(true));

  document.getElementById('btn-back-editor').addEventListener('click', () => {
    clearTimeout(state.popupTimer);
    document.getElementById('site-view').classList.add('hidden');
    document.getElementById('builder-view').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  document.querySelectorAll('[data-switch-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.style = btn.dataset.switchStyle;
      syncBuilderInputsFromState();
      openGeneratedSite(false);
    });
  });

  tbColorSelect.addEventListener('change', (e) => {
    const found = COLOR_PRESETS.find(c => c.id === e.target.value);
    if (!found) return;
    state.colorPresetId = found.id;
    state.primary = found.primary;
    state.secondary = found.secondary;
    state.accent = found.accent;
    syncBuilderInputsFromState();
    openGeneratedSite(false);
  });

  document.getElementById('btn-cycle-photo').addEventListener('click', () => {
    state.heroPhotoIndex = (state.heroPhotoIndex + 1) % STOCK_PHOTOS.length;
    syncBuilderInputsFromState();
    openGeneratedSite(false);
  });

  document.getElementById('btn-cycle-sponsor').addEventListener('click', () => {
    state.mainSponsorIndex = (state.mainSponsorIndex + 1) % MAIN_SPONSORS.length;
    syncBuilderInputsFromState();
    openGeneratedSite(false);
  });

  document.getElementById('btn-trigger-popup').addEventListener('click', () => {
    const nlModal = document.getElementById('newsletter-modal');
    const nlForm = document.getElementById('club-newsletter-form');
    const nlSuccess = document.getElementById('club-newsletter-success');
    if (nlForm) nlForm.classList.remove('hidden');
    if (nlSuccess) nlSuccess.classList.add('hidden');
    if (nlModal) nlModal.classList.remove('hidden');
  });

  document.getElementById('btn-export-html').addEventListener('click', exportStandaloneHTML);

  const artModal = document.getElementById('article-modal');
  document.getElementById('article-modal-close').addEventListener('click', () => artModal.classList.add('hidden'));
  artModal.addEventListener('click', (e) => { if (e.target === artModal) artModal.classList.add('hidden'); });

  syncBuilderInputsFromState();
}

document.addEventListener('DOMContentLoaded', initBuilderUI);
