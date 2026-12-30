/* ==========================================================================
   GRASSROOTS FC BUILDER — CORE GENERATOR ENGINE
   ========================================================================== */

const EXPORT_SITE_CSS = "/* ==========================================================================\n   GENERATED CLUB WEBSITE STYLES (SHARED + 3 DISTINCT THEMES)\n   ========================================================================== */\n.club-site {\n  --club-primary: #b91c1c;\n  --club-secondary: #111827;\n  --club-accent: #facc15;\n  --club-bg: #f1f3f5;\n  --club-surface: #ffffff;\n  --club-text: #111827;\n  --club-muted: #52606d;\n  --club-border: #d9e2ec;\n  --club-radius: 6px;\n  --club-heading-font: 'Oswald', Impact, sans-serif;\n\n  background: var(--club-bg);\n  color: var(--club-text);\n  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n  min-height: 100vh;\n}\n\n.club-site * {\n  box-sizing: border-box;\n}\n\n.club-container {\n  max-width: 1180px;\n  margin: 0 auto;\n  padding: 0 20px;\n}\n\n/* Uploaded Crest Helpers */\n.uploaded-crest-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.uploaded-crest-framed {\n  border-radius: 50%;\n  border: 4px solid var(--club-accent);\n  box-shadow: 0 0 0 3px var(--club-primary);\n  background: #fff;\n}\n\n/* Top Announcement Ticker */\n.club-ticker {\n  background: var(--club-accent);\n  color: #111827;\n  font-size: 12.5px;\n  font-weight: 800;\n  letter-spacing: 0.03em;\n  padding: 8px 16px;\n  text-align: center;\n  border-bottom: 2px solid rgba(0, 0, 0, 0.15);\n}\n\n.club-ticker span {\n  display: inline-block;\n  margin: 0 10px;\n}\n\n/* Club Header */\n.club-header {\n  background: var(--club-secondary);\n  color: #ffffff;\n  border-bottom: 5px solid var(--club-primary);\n}\n\n.club-header-inner {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 0;\n  gap: 16px;\n}\n\n.club-identity {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  text-decoration: none;\n  color: #fff;\n}\n\n.club-logo-box {\n  width: 72px;\n  height: 72px;\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.club-logo-box svg,\n.club-logo-box img {\n  width: 100%;\n  height: 100%;\n}\n\n.club-title-block h1 {\n  margin: 0;\n  font-family: var(--club-heading-font);\n  font-size: 32px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n  line-height: 1.05;\n}\n\n.club-title-block p {\n  margin: 4px 0 0;\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.8);\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n\n.club-header-sponsor {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(255, 255, 255, 0.16);\n  padding: 8px 14px;\n  border-radius: 6px;\n}\n\n.club-header-sponsor small {\n  display: block;\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: var(--club-accent);\n  font-weight: 700;\n}\n\n.club-header-sponsor strong {\n  font-size: 13.5px;\n  color: #fff;\n}\n\n/* Navigation Bar */\n.club-nav {\n  background: var(--club-primary);\n  border-bottom: 1px solid rgba(0, 0, 0, 0.2);\n}\n\n.club-nav-inner {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n\n.club-nav-links {\n  display: flex;\n  flex-wrap: wrap;\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n.club-nav-links a {\n  display: block;\n  padding: 12px 15px;\n  color: #fff;\n  text-decoration: none;\n  font-family: var(--club-heading-font);\n  font-size: 14.5px;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  transition: background 0.15s ease;\n}\n\n.club-nav-links a:hover {\n  background: rgba(0, 0, 0, 0.2);\n}\n\n.club-nav-cta {\n  background: var(--club-accent);\n  color: #111827 !important;\n  padding: 8px 14px !important;\n  border-radius: 4px;\n  font-weight: 800 !important;\n  margin: 6px 0;\n  text-decoration: none;\n  font-size: 13px;\n  font-family: var(--club-heading-font);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  cursor: pointer;\n  border: none;\n}\n\n/* Hero Section */\n.club-hero {\n  position: relative;\n  min-height: 430px;\n  display: flex;\n  align-items: flex-end;\n  background-size: cover;\n  background-position: center;\n  color: #fff;\n  overflow: hidden;\n}\n\n.club-hero-overlay {\n  position: absolute;\n  inset: 0;\n  background: linear-gradient(180deg, rgba(10, 15, 25, 0.25) 0%, rgba(10, 15, 25, 0.88) 100%);\n}\n\n.club-hero-content {\n  position: relative;\n  z-index: 2;\n  padding: 48px 0 42px;\n  width: 100%;\n}\n\n.club-hero-tag {\n  display: inline-block;\n  background: var(--club-primary);\n  color: #fff;\n  font-family: var(--club-heading-font);\n  font-size: 13px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  padding: 4px 12px;\n  border-radius: 3px;\n  margin-bottom: 12px;\n}\n\n.club-hero h2 {\n  margin: 0 0 12px;\n  font-family: var(--club-heading-font);\n  font-size: clamp(32px, 5vw, 54px);\n  line-height: 1.03;\n  text-transform: uppercase;\n  max-width: 780px;\n  text-shadow: 0 3px 14px rgba(0, 0, 0, 0.45);\n}\n\n.club-hero p {\n  margin: 0 0 22px;\n  font-size: 16px;\n  max-width: 640px;\n  color: rgba(255, 255, 255, 0.9);\n}\n\n.club-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n\n.club-btn-primary {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: var(--club-primary);\n  color: #fff;\n  border: 2px solid var(--club-primary);\n  padding: 12px 22px;\n  border-radius: var(--club-radius);\n  font-family: var(--club-heading-font);\n  font-size: 15px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.club-btn-secondary {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(255, 255, 255, 0.14);\n  color: #fff;\n  border: 2px solid #fff;\n  padding: 12px 22px;\n  border-radius: var(--club-radius);\n  font-family: var(--club-heading-font);\n  font-size: 15px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n/* Matchday Strip */\n.match-strip {\n  background: var(--club-secondary);\n  color: #fff;\n  border-top: 3px solid var(--club-accent);\n  border-bottom: 3px solid var(--club-primary);\n}\n\n.match-strip-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n\n@media (max-width: 800px) {\n  .match-strip-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.match-box {\n  padding: 20px 24px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.match-box + .match-box {\n  border-left: 1px solid rgba(255, 255, 255, 0.14);\n}\n\n@media (max-width: 800px) {\n  .match-box + .match-box {\n    border-left: none;\n    border-top: 1px solid rgba(255, 255, 255, 0.14);\n  }\n}\n\n.match-box-label {\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: var(--club-accent);\n  margin-bottom: 6px;\n}\n\n.match-teams {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-family: var(--club-heading-font);\n  font-size: 20px;\n  text-transform: uppercase;\n}\n\n.match-mini-crest {\n  width: 34px;\n  height: 34px;\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.match-mini-crest svg,\n.match-mini-crest img {\n  width: 100%;\n  height: 100%;\n}\n\n.match-score-pill {\n  background: var(--club-primary);\n  color: #fff;\n  padding: 4px 12px;\n  border-radius: 4px;\n  font-size: 18px;\n  font-weight: 800;\n  letter-spacing: 0.06em;\n}\n\n.match-meta-sub {\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.78);\n  margin-top: 6px;\n}\n\n/* Main Content Layout */\n.club-section {\n  padding: 44px 0;\n}\n\n.club-section-alt {\n  background: rgba(0, 0, 0, 0.03);\n  border-top: 1px solid var(--club-border);\n  border-bottom: 1px solid var(--club-border);\n}\n\n.section-header-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 24px;\n  padding-bottom: 10px;\n  border-bottom: 3px solid var(--club-primary);\n}\n\n.section-header-bar h2 {\n  margin: 0;\n  font-family: var(--club-heading-font);\n  font-size: 28px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n\n.section-header-bar span {\n  font-size: 13px;\n  color: var(--club-muted);\n  font-weight: 600;\n}\n\n.two-col-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.85fr) minmax(300px, 1fr);\n  gap: 28px;\n  align-items: start;\n}\n\n@media (max-width: 900px) {\n  .two-col-layout {\n    grid-template-columns: 1fr;\n  }\n}\n\n/* News Cards */\n.news-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n\n.news-grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 22px;\n}\n\n@media (max-width: 720px) {\n  .news-grid,\n  .news-grid-3 {\n    grid-template-columns: 1fr;\n  }\n}\n\n.news-card {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  border-radius: var(--club-radius);\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n  cursor: pointer;\n}\n\n.news-card:hover {\n  transform: translateY(-3px);\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.09);\n}\n\n.news-card-img-wrap {\n  position: relative;\n  aspect-ratio: 16 / 10;\n  overflow: hidden;\n  background: #111;\n}\n\n.news-card-img-wrap img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.news-badge {\n  position: absolute;\n  top: 10px;\n  left: 10px;\n  background: var(--club-primary);\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  text-transform: uppercase;\n  padding: 3px 9px;\n  border-radius: 3px;\n  letter-spacing: 0.05em;\n}\n\n.news-card-body {\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n\n.news-date {\n  font-size: 12px;\n  color: var(--club-muted);\n  margin-bottom: 5px;\n}\n\n.news-card-body h3 {\n  margin: 0 0 8px;\n  font-family: var(--club-heading-font);\n  font-size: 20px;\n  line-height: 1.2;\n}\n\n.news-card-body p {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  color: var(--club-muted);\n  flex: 1;\n}\n\n.news-read-more {\n  font-size: 12.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  color: var(--club-primary);\n  letter-spacing: 0.04em;\n}\n\n/* Sidebar Widgets & League Table */\n.club-widget {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  border-radius: var(--club-radius);\n  overflow: hidden;\n  margin-bottom: 22px;\n}\n\n.club-widget-head {\n  background: var(--club-secondary);\n  color: #fff;\n  padding: 12px 16px;\n  font-family: var(--club-heading-font);\n  font-size: 17px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  border-bottom: 3px solid var(--club-primary);\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.club-widget-body {\n  padding: 16px;\n}\n\n.league-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\n.league-table th {\n  text-align: left;\n  padding: 8px 6px;\n  background: rgba(0, 0, 0, 0.04);\n  font-size: 11px;\n  text-transform: uppercase;\n  color: var(--club-muted);\n  border-bottom: 1px solid var(--club-border);\n}\n\n.league-table td {\n  padding: 8px 6px;\n  border-bottom: 1px solid var(--club-border);\n}\n\n.league-table th:nth-child(n+3),\n.league-table td:nth-child(n+3) {\n  text-align: center;\n}\n\n.league-table tr.is-our-club {\n  background: var(--club-primary);\n  color: #fff;\n  font-weight: 800;\n}\n\n.league-table tr.is-our-club td {\n  border-bottom-color: var(--club-primary);\n}\n\n.lottery-box {\n  background: linear-gradient(135deg, var(--club-primary), var(--club-secondary));\n  color: #fff;\n  padding: 20px;\n  text-align: center;\n}\n\n.lottery-box h4 {\n  margin: 0 0 6px;\n  font-family: var(--club-heading-font);\n  font-size: 23px;\n  text-transform: uppercase;\n  color: var(--club-accent);\n}\n\n.lottery-box p {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  opacity: 0.92;\n}\n\n.admission-list {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  font-size: 13.5px;\n}\n\n.admission-list li {\n  display: flex;\n  justify-content: space-between;\n  padding: 7px 0;\n  border-bottom: 1px dashed var(--club-border);\n}\n\n.admission-list li:last-child {\n  border-bottom: none;\n}\n\n/* US Programs & Indie Merch / Squads */\n.cards-grid-4 {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n}\n\n.cards-grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n\n@media (max-width: 900px) {\n  .cards-grid-4 { grid-template-columns: repeat(2, 1fr); }\n  .cards-grid-3 { grid-template-columns: 1fr; }\n}\n\n@media (max-width: 550px) {\n  .cards-grid-4 { grid-template-columns: 1fr; }\n}\n\n.program-card,\n.merch-card {\n  background: var(--club-surface);\n  border: 1px solid var(--club-border);\n  border-radius: var(--club-radius);\n  padding: 22px 18px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.program-card-age {\n  display: inline-block;\n  background: var(--club-accent);\n  color: #111827;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 8px;\n  border-radius: 3px;\n  text-transform: uppercase;\n  margin-bottom: 10px;\n  align-self: flex-start;\n}\n\n.program-card h3,\n.merch-card h3 {\n  margin: 0 0 8px;\n  font-family: var(--club-heading-font);\n  font-size: 21px;\n  text-transform: uppercase;\n}\n\n.program-card p,\n.merch-card p {\n  margin: 0 0 14px;\n  font-size: 13.5px;\n  color: var(--club-muted);\n}\n\n.merch-art {\n  height: 150px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 14px;\n  background: rgba(0, 0, 0, 0.04);\n  border-radius: var(--club-radius);\n}\n\n.merch-price-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: auto;\n  padding-top: 10px;\n  border-top: 1px solid var(--club-border);\n}\n\n.merch-price {\n  font-family: var(--club-heading-font);\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--club-primary);\n}\n\n/* Stats / Recruitment Banner */\n.club-cta-banner {\n  background: linear-gradient(110deg, var(--club-secondary) 0%, var(--club-primary) 100%);\n  color: #fff;\n  padding: 36px 28px;\n  border-radius: var(--club-radius);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n}\n\n.club-cta-banner h3 {\n  margin: 0 0 6px;\n  font-family: var(--club-heading-font);\n  font-size: 30px;\n  text-transform: uppercase;\n}\n\n.club-cta-banner p {\n  margin: 0;\n  max-width: 620px;\n  opacity: 0.92;\n  font-size: 15px;\n}\n\n/* ==========================================================================\n   HYPER-LOCAL SPONSORS SHOWCASE\n   ========================================================================== */\n.sponsors-section {\n  background: var(--club-surface);\n  border-top: 4px solid var(--club-primary);\n  padding: 50px 0;\n}\n\n.sponsors-intro {\n  text-align: center;\n  max-width: 680px;\n  margin: 0 auto 30px;\n}\n\n.sponsors-intro h2 {\n  margin: 0 0 8px;\n  font-family: var(--club-heading-font);\n  font-size: 30px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n}\n\n.sponsors-intro p {\n  margin: 0;\n  font-size: 14.5px;\n  color: var(--club-muted);\n}\n\n.main-sponsor-banner {\n  background: #fffbeb;\n  border: 2.5px solid #d97706;\n  border-radius: 10px;\n  padding: 22px 26px;\n  margin-bottom: 26px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  color: #111827;\n}\n\n.main-sponsor-left {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n\n.main-sponsor-icon {\n  width: 66px;\n  height: 66px;\n  border-radius: 12px;\n  background: #1d4ed8;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  border: 3px solid #facc15;\n}\n\n.main-sponsor-tag {\n  display: inline-block;\n  background: #b45309;\n  color: #fff;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  padding: 2px 8px;\n  border-radius: 3px;\n  margin-bottom: 5px;\n}\n\n.main-sponsor-left h3 {\n  margin: 0 0 3px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 26px;\n  text-transform: uppercase;\n  color: #1e3a8a;\n}\n\n.main-sponsor-left p {\n  margin: 0;\n  font-size: 14px;\n  color: #374151;\n}\n\n.main-sponsor-phone {\n  text-align: right;\n  font-family: 'Oswald', sans-serif;\n}\n\n.main-sponsor-phone span {\n  display: block;\n  font-size: 12px;\n  text-transform: uppercase;\n  color: #6b7280;\n}\n\n.main-sponsor-phone strong {\n  font-size: 22px;\n  color: #b91c1c;\n}\n\n.local-sponsors-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 14px;\n}\n\n@media (max-width: 960px) {\n  .local-sponsors-grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (max-width: 520px) {\n  .local-sponsors-grid { grid-template-columns: 1fr; }\n}\n\n.sponsor-board-card {\n  background: #f8fafc;\n  border: 2px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 15px 14px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  color: #111827;\n  transition: transform 0.15s ease;\n}\n\n.sponsor-board-card:hover {\n  transform: translateY(-2px);\n}\n\n.sponsor-logo-pill {\n  width: 48px;\n  height: 48px;\n  border-radius: 10px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 10px;\n  color: #fff;\n}\n\n.sponsor-board-card h4 {\n  margin: 0 0 3px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 16.5px;\n  text-transform: uppercase;\n  line-height: 1.15;\n}\n\n.sponsor-board-role {\n  font-size: 10.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  color: #b45309;\n  margin-bottom: 6px;\n}\n\n.sponsor-board-card p {\n  margin: 0;\n  font-size: 12px;\n  color: #475569;\n  line-height: 1.35;\n}\n\n.sponsor-pitch-cta {\n  margin-top: 24px;\n  padding: 16px 20px;\n  border: 2px dashed var(--club-primary);\n  border-radius: 8px;\n  text-align: center;\n  font-size: 14px;\n  color: var(--club-text);\n  background: rgba(0, 0, 0, 0.02);\n}\n\n/* Club Footer */\n.club-footer {\n  background: var(--club-secondary);\n  color: rgba(255, 255, 255, 0.84);\n  padding: 44px 0 28px;\n  border-top: 5px solid var(--club-primary);\n}\n\n.club-footer-grid {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr 1fr;\n  gap: 28px;\n  margin-bottom: 28px;\n}\n\n@media (max-width: 780px) {\n  .club-footer-grid {\n    grid-template-columns: 1fr;\n  }\n}\n\n.club-footer h4 {\n  margin: 0 0 12px;\n  font-family: var(--club-heading-font);\n  font-size: 17px;\n  text-transform: uppercase;\n  color: var(--club-accent);\n  letter-spacing: 0.05em;\n}\n\n.club-footer p,\n.club-footer li {\n  font-size: 13.5px;\n  line-height: 1.65;\n}\n\n.club-footer ul {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n}\n\n.club-footer-bottom {\n  padding-top: 18px;\n  border-top: 1px solid rgba(255, 255, 255, 0.14);\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  gap: 10px;\n  font-size: 12.5px;\n  color: rgba(255, 255, 255, 0.65);\n}\n\n/* ==========================================================================\n   THEME VARIATIONS\n   ========================================================================== */\n\n/* 1. UK Non-League Classic (Carmarthen Town AFC vibe) */\n.club-site.theme-non-league {\n  --club-bg: #ebeff3;\n  --club-surface: #ffffff;\n  --club-text: #141b24;\n  --club-muted: #516070;\n  --club-border: #cfd8e3;\n  --club-radius: 3px;\n  --club-heading-font: 'Oswald', sans-serif;\n}\n\n.club-site.theme-non-league .club-hero {\n  min-height: 360px;\n  border-bottom: 4px solid var(--club-accent);\n}\n\n/* 2. US Community & Academy (Cedar Stars / Charlotte Eagles / Independence SC vibe) */\n.club-site.theme-us-academy {\n  --club-bg: #ffffff;\n  --club-surface: #f8fafc;\n  --club-text: #0f172a;\n  --club-muted: #475569;\n  --club-border: #e2e8f0;\n  --club-radius: 8px;\n  --club-heading-font: 'Barlow Condensed', sans-serif;\n}\n\n.club-site.theme-us-academy .club-header {\n  background: #ffffff;\n  color: #0f172a;\n  border-bottom: 4px solid var(--club-primary);\n}\n\n.club-site.theme-us-academy .club-identity {\n  color: #0f172a;\n}\n\n.club-site.theme-us-academy .club-title-block p {\n  color: #475569;\n}\n\n.club-site.theme-us-academy .club-header-sponsor {\n  background: #f1f5f9;\n  border-color: #cbd5e1;\n}\n\n.club-site.theme-us-academy .club-header-sponsor small {\n  color: var(--club-primary);\n}\n\n.club-site.theme-us-academy .club-header-sponsor strong {\n  color: #0f172a;\n}\n\n.club-site.theme-us-academy .club-hero {\n  min-height: 490px;\n  align-items: center;\n}\n\n.club-site.theme-us-academy .club-hero-overlay {\n  background: linear-gradient(90deg, rgba(10, 15, 30, 0.88) 0%, rgba(10, 15, 30, 0.45) 65%, rgba(10, 15, 30, 0.2) 100%);\n}\n\n.club-site.theme-us-academy .club-hero h2 {\n  font-style: italic;\n  font-weight: 800;\n}\n\n.us-stats-bar {\n  background: var(--club-primary);\n  color: #fff;\n  padding: 22px 0;\n}\n\n.us-stats-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  text-align: center;\n}\n\n@media (max-width: 680px) {\n  .us-stats-grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n.us-stat strong {\n  display: block;\n  font-family: var(--club-heading-font);\n  font-size: 34px;\n  line-height: 1;\n  color: var(--club-accent);\n}\n\n.us-stat span {\n  font-size: 12.5px;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  opacity: 0.92;\n}\n\n/* 3. Modern Grassroots / Indie Semi-Pro (Bigfoot FC / FC Nomade vibe) */\n.club-site.theme-indie-grassroots {\n  --club-bg: #0f1419;\n  --club-surface: #18212b;\n  --club-text: #f1f5f9;\n  --club-muted: #94a3b8;\n  --club-border: #2a3746;\n  --club-radius: 12px;\n  --club-heading-font: 'Barlow Condensed', sans-serif;\n}\n\n.club-site.theme-indie-grassroots .club-header {\n  background: #0b0f14;\n}\n\n.club-site.theme-indie-grassroots .club-hero {\n  min-height: 460px;\n}\n\n.club-site.theme-indie-grassroots .club-hero-overlay {\n  background: linear-gradient(160deg, rgba(15, 20, 25, 0.35) 0%, rgba(15, 20, 25, 0.94) 85%);\n}\n\n.club-site.theme-indie-grassroots .league-table th {\n  background: rgba(255, 255, 255, 0.05);\n}\n\n.club-site.theme-indie-grassroots .sponsors-section {\n  background: #131b24;\n}\n\n.club-site.theme-indie-grassroots .sponsor-pitch-cta {\n  background: rgba(255, 255, 255, 0.04);\n}\n\n.club-site.theme-indie-grassroots .merch-art {\n  background: rgba(255, 255, 255, 0.04);\n}\n\n/* ==========================================================================\n   MODALS (NEWSLETTER POPUP & ARTICLE READER)\n   ========================================================================== */\n.club-modal-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 1200;\n  background: rgba(10, 15, 26, 0.75);\n  backdrop-filter: blur(4px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n}\n\n.club-modal-card {\n  position: relative;\n  background: #ffffff;\n  color: #111827;\n  width: 100%;\n  max-width: 480px;\n  border-radius: 12px;\n  overflow: hidden;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);\n  animation: modalPop 0.22s ease-out;\n}\n\n@keyframes modalPop {\n  from { opacity: 0; transform: translateY(14px) scale(0.96); }\n  to { opacity: 1; transform: translateY(0) scale(1); }\n}\n\n.club-modal-close {\n  position: absolute;\n  top: 10px;\n  right: 12px;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  border: none;\n  background: rgba(0, 0, 0, 0.5);\n  color: #fff;\n  font-size: 22px;\n  line-height: 1;\n  cursor: pointer;\n  z-index: 5;\n}\n\n.newsletter-modal-head {\n  background: var(--club-primary, #b91c1c);\n  color: #fff;\n  padding: 26px 24px 20px;\n  text-align: center;\n  border-bottom: 4px solid var(--club-accent, #facc15);\n}\n\n.newsletter-modal-crest {\n  width: 64px;\n  height: 64px;\n  margin: 0 auto 10px;\n}\n\n.newsletter-modal-crest svg,\n.newsletter-modal-crest img {\n  width: 100%;\n  height: 100%;\n}\n\n.newsletter-modal-head h3 {\n  margin: 0 0 4px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 25px;\n  text-transform: uppercase;\n  letter-spacing: 0.03em;\n}\n\n.newsletter-modal-head p {\n  margin: 0;\n  font-size: 13.5px;\n  opacity: 0.92;\n}\n\n.newsletter-modal-body {\n  padding: 22px 24px 24px;\n}\n\n.newsletter-form input[type=\"email\"] {\n  width: 100%;\n  padding: 12px 14px;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 8px;\n  font-size: 14.5px;\n  margin-bottom: 12px;\n}\n\n.newsletter-check {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  font-size: 12.5px;\n  color: #475569;\n  margin-bottom: 16px;\n  cursor: pointer;\n}\n\n.newsletter-submit-btn {\n  width: 100%;\n  background: var(--club-secondary, #111827);\n  color: #fff;\n  border: none;\n  padding: 13px;\n  border-radius: 8px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 16px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  cursor: pointer;\n}\n\n.newsletter-dismiss {\n  display: block;\n  width: 100%;\n  margin-top: 10px;\n  background: none;\n  border: none;\n  color: #64748b;\n  font-size: 12.5px;\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.newsletter-success {\n  text-align: center;\n  padding: 10px 0;\n}\n\n.newsletter-success h4 {\n  margin: 0 0 6px;\n  color: #059669;\n  font-size: 20px;\n}\n\n/* Article Modal */\n.article-modal-card {\n  max-width: 640px;\n}\n\n.article-modal-img {\n  width: 100%;\n  max-height: 260px;\n  object-fit: cover;\n  display: block;\n}\n\n.article-modal-body {\n  padding: 22px 26px 26px;\n}\n\n.article-modal-tag {\n  display: inline-block;\n  background: #0f172a;\n  color: #fff;\n  font-size: 11px;\n  font-weight: 800;\n  padding: 3px 9px;\n  border-radius: 3px;\n  margin-bottom: 8px;\n}\n\n.article-modal-body h2 {\n  margin: 0 0 6px;\n  font-family: 'Oswald', sans-serif;\n  font-size: 26px;\n  line-height: 1.15;\n}\n\n.article-modal-meta {\n  font-size: 12.5px;\n  color: #64748b;\n  margin-bottom: 14px;\n}\n\n.article-modal-content p {\n  margin: 0 0 12px;\n  font-size: 14.5px;\n  line-height: 1.65;\n  color: #334155;\n}\n";

/* ---------- 1. PRESETS & DATA ---------- */

const STOCK_PHOTOS = [
  { id: 'night',  src: 'assets/night-pitch.jpg',      label: '3G Floodlit Pitch' },
  { id: 'duel',   src: 'assets/blue-orange-duel.jpg', label: 'Matchday Duel & Boards' },
  { id: 'rain',   src: 'assets/ball-rain.jpg',        label: 'Wet Turf Kickoff' },
  { id: 'tackle', src: 'assets/tackle-action.jpg',    label: '50/50 Tackle' },
  { id: 'red10',  src: 'assets/red-kick.jpg',         label: 'Veteran No. 10 Strike' }
];

const COLOR_PRESETS = [
  { id: 'carmarthen',   name: 'Carmarthen Crimson',   desc: 'Classic Non-League Red & Black', primary: '#b91c1c', secondary: '#111827', accent: '#facc15' },
  { id: 'cedar',        name: 'Cedar Forest',         desc: 'Academy Green & Charcoal',       primary: '#15803d', secondary: '#0f172a', accent: '#86efac' },
  { id: 'independence', name: 'Independence Royal',   desc: 'US Community Blue & Navy',       primary: '#1d4ed8', secondary: '#0f172a', accent: '#ef4444' },
  { id: 'charlotte',    name: 'Charlotte Navy & Gold',desc: 'Deep Navy & Athletic Orange',    primary: '#1e3a8a', secondary: '#0b132b', accent: '#f97316' },
  { id: 'claret',       name: 'Claret & Sky Blue',    desc: 'Traditional Parish Heritage',    primary: '#7f1d1d', secondary: '#1e293b', accent: '#38bdf8' },
  { id: 'wasp',         name: 'Black & Amber',        desc: 'Industrial Town Stripes',        primary: '#d97706', secondary: '#111111', accent: '#fde047' },
  { id: 'nomade',       name: 'Nomade Monochrome',    desc: 'Urban Grassroots Emerald',       primary: '#059669', secondary: '#111827', accent: '#ffffff' },
  { id: 'bigfoot',      name: 'Bigfoot Pine & Rust',  desc: 'Pacific Indie Semi-Pro',         primary: '#166534', secondary: '#1c1917', accent: '#ea580c' }
];

const CREST_SHAPES = [
  { id: 'roundel', label: 'Classic Roundel (丸ふち)' },
  { id: 'shield',  label: 'Heritage Shield (盾型)' },
  { id: 'modern',  label: 'Modern Crest (五角盾)' },
  { id: 'laurel',  label: 'Laurel Badge (月桂樹)' },
  { id: 'diamond', label: 'Diamond Patch (ひし形)' },
  { id: 'ribbon',  label: 'Crest & Ribbon (リボン付)' }
];

const CREST_PATTERNS = [
  { id: 'solid',    label: 'Solid' },
  { id: 'stripes',  label: 'Vertical Stripes' },
  { id: 'hoops',    label: 'Hoops' },
  { id: 'sash',     label: 'Diagonal Sash' },
  { id: 'quarters', label: 'Quarters' }
];

const CREST_ICONS = [
  { id: 'ball',     label: '⚽ Football' },
  { id: 'eagle',    label: '🦅 Eagle / Bird' },
  { id: 'crown',    label: '👑 Crown' },
  { id: 'pine',     label: '🌲 Pine Tree' },
  { id: 'stars',    label: '★★★ Three Stars' },
  { id: 'cross',    label: '✚ Heritage Cross' },
  { id: 'initials', label: 'ABC Initials' }
];

const STYLE_LABELS = {
  'non-league':       'UK Non-League Classic',
  'us-academy':       'US Community & Academy',
  'indie-grassroots': 'Indie Grassroots & Semi-Pro'
};

const RANDOM_POOLS = {
  uk: {
    names: ['Westbrook Town AFC', 'Lower Ditchley Athletic', 'Brampton Rovers FC', 'Pen-y-Bont Wanderers', 'Redbridge Rangers FC', 'Alderford United', 'Millbrook Borough AFC'],
    nicknames: ['The Plumbers', 'The Mudlarks', 'The Robins', 'The Millers', 'The Brickies', 'The Ducks'],
    grounds: ['Mill Lane Recreation Ground', 'Station Road Park', 'The Memorial Playing Fields', 'Old Brewery Meadow', 'Council Pitch #2 (Next to Aldi)'],
    leagues: ['Mid-County Division Two South', 'Western Counties Premier', 'Regional Senior League Div. 1', 'Shire Combination East'],
    mottos: ['Proper Non-League Football • Rain or Shine', 'Pride of the Parish Since Day One', 'Passion, Pints & 90 Minutes of Grafting']
  },
  us: {
    names: ['Cedar Valley Stars SC', 'Tri-County Eagles FC', 'Piedmont Independence SC', 'Oakridge United FC', 'Blue Ridge Rapids SC', 'Metro Harbor Athletic'],
    nicknames: ['The Eagles', 'The Stars', 'The Pioneers', 'The Oaks', 'The Rapids'],
    grounds: ['Eastside Sports Complex Field #4', 'Memorial High Turf Stadium', 'Civic Park Athletic Fields', 'County Regional Soccer Complex'],
    leagues: ['Mid-Atlantic Semi-Pro Division', 'Regional Amateur Premier League', 'Tri-State Community Conference', 'Metro Adult & Youth Premier'],
    mottos: ['Developing Players & Character Since Day One', 'Community First • Pathway to College & Beyond', 'One Club. One Town. Every Weekend.']
  },
  indie: {
    names: ['Bigfoot Valley FC', 'FC Nomade Athletic', 'Timberline Rovers FC', 'Eastside Concrete FC', 'Midnight Astro FC', 'Cascadia Grassroots SC'],
    nicknames: ['The Sasquatch', 'The Nomads', 'The Night Owls', 'The Concrete', 'The Outlaws'],
    grounds: ['Riverside 3G Floodlit Cage', 'Harborfront Municipal Turf', 'Old Mill Commons Pitch #1', 'Central Park North Astro'],
    leagues: ['Metro Sunday League Div. 2', 'City Independent Football League', 'Prefectural Amateur Division 3', 'Pacific Grassroots Conference'],
    mottos: ['No Ego. Just Football & Post-Match Beers.', 'All Levels Welcome • Floodlit Tuesdays', 'Built by Locals, Backed by the Neighbourhood']
  }
};

const MAIN_SPONSORS = [
  {
    name: "Dave's Plumbing & Heating",
    tagline: "24/7 Emergency Boilers, Burst Pipes & Bathroom Fitting — Ask for Dave!",
    phone: "01234 555-PIPE",
    badgeBg: "#1d4ed8",
    icon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  },
  {
    name: "B&K Scaffolding & Plant Hire",
    tagline: "Domestic & Commercial Scaffolding Across the County — Free Quotes from Kev",
    phone: "01234 555-SCAFF",
    badgeBg: "#b45309",
    icon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`
  },
  {
    name: "Mick's Auto, Tyres & MOT Centre",
    tagline: "Brakes, Exhausts & Servicing — Show Your Match Programme for 10% Off!",
    phone: "01234 555-TYRE",
    badgeBg: "#dc2626",
    icon: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="3" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="21"/><line x1="3" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="21" y2="12"/></svg>`
  }
];

const LOCAL_SPONSORS = [
  {
    name: "O'Malley & Sons Roofing",
    role: "Away Kit Sponsor",
    copy: "Flat roofs, slates & guttering. Keeping the parish dry since 1988.",
    color: "#0f766e",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>`
  },
  {
    name: "Kebab King High Street",
    role: "Man of the Match Sponsor",
    copy: "Free large doner & chips for every home Man of the Match winner!",
    color: "#b91c1c",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 18h18"/><path d="M5 18l1-9 6 4 6-4 1 9"/></svg>`
  },
  {
    name: "The Crown & Anchor Pub",
    role: "Official Clubhouse Partner",
    copy: "Post-match pints, Sky Sports & Thursday £7 Curry Night. Dogs welcome.",
    color: "#78350f",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6h10v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2"/></svg>`
  },
  {
    name: "Sparky's Electrical Ltd",
    role: "Floodlight Maintainer",
    copy: "Rewires, fuse boards & emergency callouts. NICEIC registered.",
    color: "#ca8a04",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  },
  {
    name: "Trim & Proper Barbers",
    role: "Matchball Sponsor",
    copy: "Skin fades, short back & sides. Walk-ins only — Cash preferred.",
    color: "#1e293b",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/></svg>`
  },
  {
    name: "Valley Skip & Van Hire",
    role: "Youth Team Kit Sponsor",
    copy: "Mini & builder skips delivered same day. Transit vans from £45/day.",
    color: "#15803d",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="6" width="15" height="10" rx="1"/><path d="M16 10h4l3 3v3h-7z"/><circle cx="5.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/></svg>`
  },
  {
    name: "Golden Wok Takeaway",
    role: "Dugout Sponsor",
    copy: "Open till 11pm Fri-Sun. Free prawn crackers on orders over £20.",
    color: "#991b1b",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 12h16a8 8 0 0 1-16 0z"/><line x1="7" y1="4" x2="11" y2="12"/><line x1="14" y1="4" x2="13" y2="12"/></svg>`
  },
  {
    name: "Pete's Carpet & Flooring",
    role: "Pitchside Board Sponsor",
    copy: "Warehouse behind the petrol station. Free home measuring service!",
    color: "#4338ca",
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="5" width="18" height="14" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="19"/></svg>`
  }
];

/* ---------- 2. APPLICATION STATE ---------- */

const state = {
  clubName: 'Westbrook Town AFC',
  nickname: 'The Plumbers',
  founded: '1974',
  ground: 'Mill Lane Recreation Ground',
  league: 'Mid-County Division Two South',
  motto: 'Pride of the Parish • Proper Grassroots Football Since 1974',
  colorPresetId: 'carmarthen',
  primary: '#b91c1c',
  secondary: '#111827',
  accent: '#facc15',
  style: 'non-league',
  heroPhotoIndex: 0,
  crestMode: 'preset', // 'preset' | 'upload'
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

/* ---------- 3. UTILITY HELPERS ---------- */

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
          <rect x="64" y="79" width="72" height="42" rx="6" fill="rgba(17,24,39,0.78)" stroke="${accent}" stroke-width="2.5"/>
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
          <path id="${uid}_botArc" d="M 168,108 A 68,68 0 0,1 32,108"/>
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
        <rect x="34" y="156" width="132" height="26" rx="5" fill="${secondary}" stroke="${accent}" stroke-width="2.5"/>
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

  // Default: Heritage Shield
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

function renderMerchSVG(type, primary, secondary, accent, initials) {
  if (type === 'shirt') {
    return `
      <svg width="130" height="130" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 20 L56 14 C62 24 78 24 84 14 L100 20 L126 44 L112 62 L98 52 L98 122 L42 122 L42 52 L28 62 L14 44 Z" fill="${primary}" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
        <rect x="55" y="22" width="10" height="98" fill="${secondary}" opacity="0.85"/>
        <rect x="75" y="22" width="10" height="98" fill="${secondary}" opacity="0.85"/>
        <rect x="48" y="64" width="44" height="16" rx="2" fill="#ffffff" stroke="#111827" stroke-width="1.5"/>
        <text x="70" y="75" text-anchor="middle" fill="#1e3a8a" font-family="Oswald, sans-serif" font-size="8.5" font-weight="700">DAVE'S PLUMBING</text>
        <circle cx="84" cy="44" r="7" fill="${accent}" stroke="#111827" stroke-width="1.5"/>
      </svg>`;
  }
  if (type === 'scarf') {
    return `
      <svg width="145" height="120" viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="42" width="128" height="36" rx="4" fill="${primary}" stroke="#111827" stroke-width="3"/>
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
      <rect x="24" y="84" width="92" height="28" rx="6" fill="${primary}" stroke="#111827" stroke-width="3"/>
      <rect x="55" y="90" width="30" height="16" rx="3" fill="${accent}" stroke="#111827" stroke-width="1.5"/>
      <text x="70" y="102" text-anchor="middle" fill="#111827" font-family="Oswald, sans-serif" font-size="10" font-weight="700">${escapeHtml(initials)}</text>
    </svg>`;
}

/* ---------- 5. DYNAMIC CONTENT GENERATORS (TABLE, NEWS, FIXTURES) ---------- */

function getRegionalContext() {
  if (state.style === 'us-academy') {
    return {
      currency: '$',
      admission: '$8 Adults • Kids in Club Jersey FREE',
      rivals: [
        { name: 'Tri-County Rovers SC', c1: '#047857', c2: '#064e3b' },
        { name: 'Oakridge Athletic FC', c1: '#7c2d12', c2: '#431407' },
        { name: 'Valley Forge United',  c1: '#1d4ed8', c2: '#1e3a8a' },
        { name: 'Cedar Creek City',     c1: '#6d28d9', c2: '#4c1d95' },
        { name: 'Harborview Rapids',    c1: '#0369a1', c2: '#0c4a6e' },
        { name: 'Northside Metro SC',   c1: '#be123c', c2: '#881337' },
        { name: 'Summit County FC',     c1: '#374151', c2: '#111827' }
      ],
      ticker: `📢 FALL 2026 TRYOUT REGISTRATION NOW OPEN FOR U9–U19 &amp; SENIOR SQUADS • FREE COMMUNITY CLINIC THIS SATURDAY AT ${escapeHtml(state.ground.toUpperCase())}`,
      popupTitle: 'JOIN THE CLUB NEWSLETTER',
      popupSub: `Get tryout dates, weekend game schedules &amp; field weather alerts from ${escapeHtml(state.clubName)}.`,
      popupCheck: 'Also email me about youth coaching &amp; weekend snack-stand volunteer shifts'
    };
  }
  if (state.style === 'indie-grassroots') {
    return {
      currency: '$',
      admission: 'Free Entry • Donation Bucket at the Gate',
      rivals: [
        { name: 'FC Riverside Concrete', c1: '#0f766e', c2: '#134e4a' },
        { name: 'Eastside Wanderers',    c1: '#b45309', c2: '#78350f' },
        { name: 'Old Mill Athletic',     c1: '#4338ca', c2: '#312e81' },
        { name: 'Harbor Nomads FC',      c1: '#be185d', c2: '#831843' },
        { name: 'Pinehurst Rovers',      c1: '#15803d', c2: '#14532d' },
        { name: 'Station Road 09',       c1: '#334155', c2: '#0f172a' },
        { name: 'Docklands United',      c1: '#b91c1c', c2: '#7f1d1d' }
      ],
      ticker: `⚡ OPEN TRAINING EVERY TUESDAY 7:30 PM ON THE 3G ASTRO — NEW PLAYERS &amp; GOALKEEPERS DESPERATELY WANTED • POST-MATCH PINTS AT THE CROWN &amp; ANCHOR`,
      popupTitle: 'SUBSCRIBE FOR MATCHDAY ALERTS',
      popupSub: `Fixtures, pitch changes, new merch drops &amp; open training sessions straight to your inbox.`,
      popupCheck: 'Yes, I can bring spare bibs or occasionally play in goal if needed 🧤'
    };
  }
  // UK Non-League Classic
  return {
    currency: '£',
    admission: 'Adults £6 • Concessions £4 • Dogs on Leads Welcome',
    rivals: [
      { name: 'Lower Ditchley AFC',  c1: '#1e40af', c2: '#1e3a8a' },
      { name: 'Brampton Rovers',     c1: '#047857', c2: '#064e3b' },
      { name: 'Pen-y-Bont Town',     c1: '#991b1b', c2: '#450a0a' },
      { name: 'Alderford Rangers',   c1: '#b45309', c2: '#451a03' },
      { name: 'Redbridge Athletic',  c1: '#4338ca', c2: '#1e1b4b' },
      { name: 'Millbrook Swifts',    c1: '#374151', c2: '#111827' },
      { name: 'St. Jude Villa FC',   c1: '#7e22ce', c2: '#3b0764' }
    ],
    ticker: `⚠️ SATURDAY'S HOME GAME SUBJECT TO 9:30 AM PITCH INSPECTION — BAR &amp; TEA HUT OPEN FROM 1:30 PM • MATCHDAY PROGRAMMES £2 (CASH ONLY) • 50/50 RAFFLE JACKPOT NOW £145!`,
    popupTitle: 'SUBSCRIBE TO MATCHDAY UPDATES',
    popupSub: `Never miss a pitch inspection call, fixture change, or 100 Club Lottery result from ${escapeHtml(state.clubName)}.`,
    popupCheck: 'Tick here if you can occasionally run the line or help out in the Tea Hut ☕'
  };
}

function buildLeagueTableData(rivals) {
  const rows = [
    { team: rivals[0].name, p: 18, w: 12, d: 3, l: 3, gd: '+18', pts: 39 },
    { team: rivals[1].name, p: 18, w: 11, d: 4, l: 3, gd: '+14', pts: 37 },
    { team: rivals[2].name, p: 17, w: 10, d: 3, l: 4, gd: '+9',  pts: 33 },
    { team: rivals[3].name, p: 18, w: 9,  d: 4, l: 5, gd: '+5',  pts: 31 },
    { team: state.clubName, p: 17, w: 8,  d: 4, l: 5, gd: '+4',  pts: 28, ours: true },
    { team: rivals[4].name, p: 18, w: 7,  d: 5, l: 6, gd: '-2',  pts: 26 },
    { team: rivals[5].name, p: 18, w: 5,  d: 4, l: 9, gd: '-11', pts: 19 },
    { team: rivals[6].name, p: 18, w: 2,  d: 3, l: 13, gd: '-27', pts: 9 }
  ];
  return rows;
}

function buildClubArticles(ctx, sponsor) {
  const rival1 = ctx.rivals[1].name;
  const rival2 = ctx.rivals[4].name;
  return [
    {
      tag: 'MATCH REPORT',
      date: 'Saturday • First Team',
      img: 'assets/blue-orange-duel.jpg',
      title: `Gritty 2-2 Draw Against ${rival1} in Front of 142 Supporters`,
      excerpt: `${state.nickname} fought back from two goals down after the break with an 88th-minute header from center-half Gaz.`,
      body: [
        `A bumper crowd of 142 braved the swirling wind at ${state.ground} as ${state.clubName} rescued a dramatic point against promotion-chasing ${rival1}.`,
        `After falling 2-0 behind inside 35 minutes, manager Terry delivered a rousing half-time talk (audible from the Tea Hut) that transformed the second half. Substitute striker Danny halved the deficit on 64 minutes before big Gaz powered home a near-post corner in the 88th minute.`,
        `Man of the Match (sponsored by Kebab King High Street) went to midfield dynamo Sam, who covered every blade of grass despite working an early shift.`
      ]
    },
    {
      tag: 'CLUB NEWS',
      date: 'Wednesday • Ground Update',
      img: 'assets/night-pitch.jpg',
      title: `Floodlights Repaired Ahead of Tuesday Night Cup Tie Under the Lights`,
      excerpt: `Huge thanks to Sparky's Electrical Ltd for fixing tower #3 just in time for our midweek clash with ${rival2}.`,
      body: [
        `We are pleased to confirm that all four floodlight pylons at ${state.ground} are back at 100% power following emergency bulb and ballast work carried out by our loyal club partner, Sparky's Electrical Ltd.`,
        `Tuesday's midweek fixture kicks off at 7:45 PM sharp. Hot Bovril, pies, and matchday programmes will be on sale from 7:00 PM. Please park considerately along the main road as the gravel car park fills up fast.`
      ]
    },
    {
      tag: 'TRAINING & TRIALS',
      date: 'Monday • All Squads',
      img: 'assets/ball-rain.jpg',
      title: `Wet Weather Doesn't Stop Us — New Players & Goalkeepers Welcome`,
      excerpt: `Looking for competitive local football with a great social side? Come down Tuesday at 7:30 PM on the 3G Astro.`,
      body: [
        `${state.clubName} is actively welcoming new players across our First Team, Reserves, and Sunday Veterans squads for the remainder of the 2026/27 campaign.`,
        `Whether you've just moved to the area or are dusting off your boots after a couple of seasons away, everyone gets a fair run-out. First session is completely free — just bring astro boots, shin pads, and a good attitude.`
      ]
    },
    {
      tag: 'COMMUNITY',
      date: 'Last Week • Sponsorship',
      img: 'assets/red-kick.jpg',
      title: `Veteran No. 10 Makes 250th Club Appearance in New ${sponsor.name} Kit`,
      excerpt: `Club legend Marco reached a remarkable milestone on Saturday, capping it off with a trademark 25-yard free kick.`,
      body: [
        `Everyone at ${state.clubName} would like to congratulate Marco on reaching 250 senior appearances for ${state.nickname} since joining back in 2016.`,
        `Before kick-off, Chairman Bob presented him with a commemorative tankard from The Crown & Anchor Pub, alongside a fresh set of training bibs generously funded by our main shirt sponsor, ${sponsor.name}.`
      ]
    }
  ];
}

/* ---------- 6. RENDER FULL CLUB WEBSITE ---------- */

function renderSponsorsSection(sponsor, ctx) {
  const boardsHtml = LOCAL_SPONSORS.map(sp => `
    <div class="sponsor-board-card">
      <div class="sponsor-logo-pill" style="background:${sp.color}">
        ${sp.icon}
      </div>
      <div class="sponsor-board-role">${sp.role}</div>
      <h4>${sp.name}</h4>
      <p>${sp.copy}</p>
    </div>
  `).join('');

  return `
    <section id="sponsors" class="sponsors-section">
      <div class="club-container">
        <div class="sponsors-intro">
          <h2>Proud Local Sponsors &amp; Pitchside Partners</h2>
          <p>Grassroots football only survives thanks to the incredible local tradespeople, pubs, and family businesses who back ${escapeHtml(state.clubName)} every season.</p>
        </div>

        <div class="main-sponsor-banner">
          <div class="main-sponsor-left">
            <div class="main-sponsor-icon" style="background:${sponsor.badgeBg}">${sponsor.icon}</div>
            <div>
              <span class="main-sponsor-tag">Official Front-of-Shirt Main Sponsor</span>
              <h3>${sponsor.name}</h3>
              <p>${sponsor.tagline}</p>
            </div>
          </div>
          <div class="main-sponsor-phone">
            <span>Call Today — Mention ${escapeHtml(state.clubName)}</span>
            <strong>${sponsor.phone}</strong>
          </div>
        </div>

        <div class="local-sponsors-grid">
          ${boardsHtml}
        </div>

        <div class="sponsor-pitch-cta">
          <strong>Want your local business on a pitchside perimeter board?</strong>
          Full-season boards from <strong>${ctx.currency}150/year</strong> (includes 2 season tickets &amp; programme advert).
          Email <u>sponsors@${slugify(state.clubName)}.club</u> or ask Chairman Bob at the bar!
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
        <button type="button" class="club-modal-close" data-close-newsletter aria-label="Close">×</button>
        <div class="newsletter-modal-head">
          <div class="newsletter-modal-crest">${renderCrestMarkup()}</div>
          <h3 id="nl-title">${ctx.popupTitle}</h3>
          <p>${ctx.popupSub}</p>
        </div>
        <div class="newsletter-modal-body">
          <form class="newsletter-form" id="club-newsletter-form">
            <input type="email" required placeholder="Enter your email address (e.g. fan@localmail.com)" />
            <label class="newsletter-check">
              <input type="checkbox" />
              <span>${ctx.popupCheck}</span>
            </label>
            <button type="submit" class="newsletter-submit-btn">Subscribe — Up The ${escapeHtml(state.nickname.replace(/^The\s+/i, ''))}!</button>
            <button type="button" class="newsletter-dismiss" data-close-newsletter>No thanks, I'll check the noticeboard at the pub</button>
          </form>
          <div class="newsletter-success hidden" id="club-newsletter-success">
            <h4>⚽ Cheers! You're on the list!</h4>
            <p style="font-size:13.5px;color:#475569;margin:0 0 14px">You'll receive our next matchday bulletin and pitch inspection updates.</p>
            <button type="button" class="newsletter-submit-btn" data-close-newsletter>Back to Club Website</button>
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
        <span class="news-read-more">Read Full Story →</span>
      </div>
    </article>
  `).join('');

  // Style-specific Middle Content
  let mainContentHTML = '';

  if (state.style === 'us-academy') {
    mainContentHTML = `
      <div class="us-stats-bar">
        <div class="club-container us-stats-grid">
          <div class="us-stat"><strong>24</strong><span>Youth &amp; Senior Teams</span></div>
          <div class="us-stat"><strong>480+</strong><span>Local Registered Players</span></div>
          <div class="us-stat"><strong>EST. ${escapeHtml(state.founded)}</strong><span>Serving Our Community</span></div>
          <div class="us-stat"><strong>100%</strong><span>Volunteer &amp; Sponsor Backed</span></div>
        </div>
      </div>

      <section id="programs" class="club-section">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Club Programs &amp; Pathways</h2>
            <span>Registration Open for 2026/27 Season</span>
          </div>
          <div class="cards-grid-4">
            <div class="program-card">
              <div>
                <span class="program-card-age">Ages 18+</span>
                <h3>Men's First Team</h3>
                <p>Competing in the ${escapeHtml(state.league)}. Weekly evening training and competitive weekend fixtures.</p>
              </div>
              <button type="button" class="club-btn-primary" data-open-newsletter style="width:100%;justify-content:center">Tryout Info</button>
            </div>
            <div class="program-card">
              <div>
                <span class="program-card-age">Ages U8–U19</span>
                <h3>Youth Travel Academy</h3>
                <p>Licensed local coaches focusing on technical development, teamwork, and high school / college prep.</p>
              </div>
              <button type="button" class="club-btn-primary" data-open-newsletter style="width:100%;justify-content:center">Register Now</button>
            </div>
            <div class="program-card">
              <div>
                <span class="program-card-age">Ages 16+</span>
                <h3>Women's Premier Squad</h3>
                <p>Fast-growing senior women's side playing Sunday afternoon matches at ${escapeHtml(state.ground)}.</p>
              </div>
              <button type="button" class="club-btn-primary" data-open-newsletter style="width:100%;justify-content:center">Join Squad</button>
            </div>
            <div class="program-card">
              <div>
                <span class="program-card-age">Summer &amp; Fall</span>
                <h3>Community Rec &amp; Camps</h3>
                <p>Affordable neighborhood soccer clinics. Free club t-shirt and ball included thanks to ${sponsor.name}.</p>
              </div>
              <button type="button" class="club-btn-primary" data-open-newsletter style="width:100%;justify-content:center">View Dates</button>
            </div>
          </div>
        </div>
      </section>

      <section id="news" class="club-section club-section-alt">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Latest Club News &amp; Match Reports</h2>
            <span>Updates from ${escapeHtml(state.ground)}</span>
          </div>
          <div class="two-col-layout">
            <div class="news-grid">${newsCards(articles)}</div>
            <aside>
              ${renderLeagueTableWidget(tableRows)}
              <div class="club-widget">
                <div class="lottery-box">
                  <h4>Fall Tryouts Open</h4>
                  <p>Open evaluations every Tuesday &amp; Thursday evening at ${escapeHtml(state.ground)}.</p>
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
          <div class="club-cta-banner" style="margin-bottom:38px">
            <div>
              <h3>Players Wanted — All Levels Welcome</h3>
              <p>Training every Tuesday at 7:30 PM at ${escapeHtml(state.ground)}. First session free, zero ego, guaranteed post-match pints at The Crown &amp; Anchor.</p>
            </div>
            <button type="button" class="club-btn-secondary" data-open-newsletter>Join A Session →</button>
          </div>

          <div class="section-header-bar">
            <h2>Club Merch &amp; Matchday Essentials</h2>
            <span>100% of Profits Pay For Pitch Hire &amp; Matchballs</span>
          </div>
          <div class="cards-grid-3">
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('shirt', state.primary, state.secondary, state.accent, initials)}</div>
              <h3>2026/27 Official Home Shirt</h3>
              <p>Featuring ${sponsor.name} on the chest. Slightly tight fit — we recommend sizing up if you enjoy post-match kebabs.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}38</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:8px 14px;font-size:13px">Pre-Order</button>
              </div>
            </div>
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('scarf', state.primary, state.secondary, state.accent, initials)}</div>
              <h3>Terrace Bar Scarf</h3>
              <p>Essential for freezing Tuesday night cup ties on the touchline. Woven acrylic in club colors.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}14</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:8px 14px;font-size:13px">Order</button>
              </div>
            </div>
            <div class="merch-card">
              <div class="merch-art">${renderMerchSVG('beanie', state.primary, state.secondary, state.accent, initials)}</div>
              <h3>Floodlight Bobble Beanie</h3>
              <p>Embroidered with ${initials} patch. Keeps your ears warm while watching a 0-0 draw in November.</p>
              <div class="merch-price-row">
                <span class="merch-price">${ctx.currency}12</span>
                <button type="button" class="club-btn-primary" data-open-newsletter style="padding:8px 14px;font-size:13px">Order</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="news" class="club-section club-section-alt">
        <div class="club-container">
          <div class="section-header-bar">
            <h2>Match Reports &amp; Club Dispatches</h2>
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
                    <li><span>Subs / Match Fee</span><strong>${ctx.currency}5 / game</strong></li>
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  } else {
    // UK Non-League Classic (Carmarthen Town AFC vibe)
    mainContentHTML = `
      <section id="news" class="club-section">
        <div class="club-container two-col-layout">
          <div>
            <div class="section-header-bar">
              <h2>Latest Club News &amp; Match Reports</h2>
              <span>Official Website of ${escapeHtml(state.nickname)}</span>
            </div>
            <div class="news-grid">
              ${newsCards(articles)}
            </div>

            <div class="club-widget" style="margin-top:26px" id="ground">
              <div class="club-widget-head"><span>Matchday Information — ${escapeHtml(state.ground)}</span></div>
              <div class="club-widget-body" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;align-items:center">
                <img src="assets/tackle-action.jpg" alt="Match action" style="width:100%;border-radius:4px;display:block" />
                <div>
                  <h4 style="margin:0 0 8px;font-family:var(--club-heading-font);font-size:20px;text-transform:uppercase">Visiting Supporters Welcome!</h4>
                  <p style="margin:0 0 10px;font-size:13.5px;color:var(--club-muted)">
                    Turnstiles and the Clubhouse Bar open 90 minutes before kick-off. Hot pies, tea, coffee, and Bovril served from the Tea Hut behind the north goal.
                  </p>
                  <p style="margin:0;font-size:13px;color:var(--club-muted)">
                    <strong>Parking:</strong> Free gravel car park (40 spaces). Please do not block the entrance to the farm next door. Cash preferred at the gate.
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
                  <li><span>Half-Time 50/50 Ticket</span><strong>£1.00</strong></li>
                  <li><span>Dogs on Leads</span><strong>Welcome 🐾</strong></li>
                </ul>
              </div>
            </div>

            <div class="club-widget">
              <div class="lottery-box">
                <h4>Club 100 Lottery</h4>
                <p>Just £5 a month helps pay for kit washing, pitch line-marking &amp; floodlights. Monthly top prize £100!</p>
                <button type="button" class="club-nav-cta" data-open-newsletter>Enter This Month's Draw</button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;
  }

  return `
    <div class="club-site theme-${state.style}" style="${inlineThemeVars}">
      <!-- Announcement Ticker -->
      <div class="club-ticker">
        <span>${ctx.ticker}</span>
      </div>

      <!-- Header -->
      <header class="club-header">
        <div class="club-container club-header-inner">
          <a href="#top" class="club-identity" id="top">
            <div class="club-logo-box">${crestMarkup}</div>
            <div class="club-title-block">
              <h1>${escapeHtml(state.clubName)}</h1>
              <p>${escapeHtml(state.league)} • Est. ${escapeHtml(state.founded)} • "${escapeHtml(state.nickname)}"</p>
            </div>
          </a>
          <div class="club-header-sponsor">
            <div>
              <small>Principal Club Partner</small>
              <strong>${sponsor.name}</strong>
            </div>
          </div>
        </div>
      </header>

      <!-- Navigation -->
      <nav class="club-nav" aria-label="Club Navigation">
        <div class="club-container club-nav-inner">
          <ul class="club-nav-links">
            <li><a href="#top">Home</a></li>
            <li><a href="#fixtures">Fixtures</a></li>
            <li><a href="#news">News</a></li>
            <li><a href="#table">League Table</a></li>
            <li><a href="#sponsors">Local Sponsors</a></li>
          </ul>
          <button type="button" class="club-nav-cta" data-open-newsletter>🔔 Matchday Alerts</button>
        </div>
      </nav>

      <!-- Hero Banner -->
      <section class="club-hero" style="background-image:url('${heroPhoto.src}')">
        <div class="club-hero-overlay"></div>
        <div class="club-container club-hero-content">
          <span class="club-hero-tag">${escapeHtml(state.league)} • 2026/27 Season</span>
          <h2>${escapeHtml(state.clubName)} — ${escapeHtml(state.motto)}</h2>
          <p>Home matches played at <strong>${escapeHtml(state.ground)}</strong>. ${ctx.admission}.</p>
          <div class="club-hero-actions">
            <a href="#fixtures" class="club-btn-primary">Next Matchday Info</a>
            <button type="button" class="club-btn-secondary" data-open-newsletter>Subscribe To Updates</button>
          </div>
        </div>
      </section>

      <!-- Next Match & Last Result Strip -->
      <section id="fixtures" class="match-strip">
        <div class="club-container match-strip-grid">
          <div class="match-box">
            <div>
              <div class="match-box-label">NEXT HOME FIXTURE • SATURDAY 3:00 PM</div>
              <div class="match-teams">
                <span class="match-mini-crest">${crestMarkup}</span>
                <span>${escapeHtml(state.clubName)}</span>
                <span style="opacity:0.6;font-size:15px">VS</span>
                <span class="match-mini-crest">${renderOpponentCrestSVG(nextRival.name, nextRival.c1, nextRival.c2)}</span>
                <span>${escapeHtml(nextRival.name)}</span>
              </div>
              <div class="match-meta-sub">📍 ${escapeHtml(state.ground)} • ${ctx.admission}</div>
            </div>
          </div>

          <div class="match-box">
            <div>
              <div class="match-box-label">LAST RESULT • ${escapeHtml(state.league.toUpperCase())}</div>
              <div class="match-teams">
                <span>${escapeHtml(state.clubName)}</span>
                <span class="match-score-pill">2 – 2</span>
                <span>${escapeHtml(lastRival.name)}</span>
              </div>
              <div class="match-meta-sub">⚽ Scorers: Danny (64'), Big Gaz (88') • Att: 142 • MOTM: Sam</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Style-Specific Main Content -->
      ${mainContentHTML}

      <!-- Hyper-Local Sponsors Showcase -->
      ${renderSponsorsSection(sponsor, ctx)}

      <!-- Footer -->
      <footer class="club-footer">
        <div class="club-container">
          <div class="club-footer-grid">
            <div>
              <h4>${escapeHtml(state.clubName)}</h4>
              <p>${escapeHtml(state.motto)}</p>
              <p><strong>Home Ground:</strong> ${escapeHtml(state.ground)}<br/>
              <strong>League:</strong> ${escapeHtml(state.league)}</p>
            </div>
            <div>
              <h4>Club Committee Contacts</h4>
              <ul>
                <li><strong>Chairman:</strong> Bob Henderson</li>
                <li><strong>Club Secretary:</strong> Karen Davies</li>
                <li><strong>First Team Manager:</strong> Terry "Tez" Hughes</li>
                <li><strong>Email:</strong> secretary@${slugify(state.clubName)}.club</li>
              </ul>
            </div>
            <div>
              <h4>Follow ${escapeHtml(state.nickname)}</h4>
              <ul>
                <li>Pitch Inspection Hotline: Check X / Facebook at 9:30 AM</li>
                <li>Clubhouse Bar: Open Matchdays &amp; Thursdays</li>
                <li><a href="#sponsors" style="color:var(--club-accent)">Support Our Local Sponsors ↑</a></li>
              </ul>
            </div>
          </div>
          <div class="club-footer-bottom">
            <span>© 2026 ${escapeHtml(state.clubName)} (Est. ${escapeHtml(state.founded)}). All Rights Reserved.</span>
            <span>Built with Grassroots FC Builder • Powered by Volunteer Spirit &amp; Tea Hut Pies</span>
          </div>
        </div>
      </footer>

      <!-- Subscribe Newsletter Popup -->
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
      <button type="button" class="club-modal-close" id="article-modal-close" aria-label="Close">×</button>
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

/* ---------- 8. UI WIRING & INTERACTIONS ---------- */

function updateLivePreview() {
  document.getElementById('live-crest-preview').innerHTML = renderCrestMarkup();
  document.getElementById('live-est').textContent = `EST. ${state.founded || '1974'}`;
  document.getElementById('live-name').textContent = state.clubName || 'Your Football Club';
  document.getElementById('live-league').textContent = state.league || 'Regional Division';
  document.getElementById('live-style-name').textContent = STYLE_LABELS[state.style];
  document.getElementById('live-ground').textContent = state.ground || 'Local Recreation Ground';
  document.getElementById('live-sponsor-preview').textContent = MAIN_SPONSORS[state.mainSponsorIndex % MAIN_SPONSORS.length].name;

  document.getElementById('swatch-1').style.background = state.primary;
  document.getElementById('swatch-2').style.background = state.secondary;
  document.getElementById('swatch-3').style.background = state.accent;

  document.getElementById('live-preview-banner').style.background =
    `linear-gradient(135deg, ${state.primary} 0%, ${state.secondary} 100%)`;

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
  document.querySelectorAll('.style-card').forEach(el => {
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
  document.querySelectorAll('.step-tab').forEach(tab => {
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

  // Sync toolbar active states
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

  // Interactive article reader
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
  // 1. Populate Color Presets
  const colorGrid = document.getElementById('color-preset-grid');
  const tbColorSelect = document.getElementById('tb-color-select');
  COLOR_PRESETS.forEach(c => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-preset-card' + (c.id === state.colorPresetId ? ' selected' : '');
    btn.dataset.colorId = c.id;
    btn.innerHTML = `
      <div class="preset-dots">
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
    opt.textContent = `🎨 ${c.name}`;
    tbColorSelect.appendChild(opt);
  });

  // 2. Populate Hero Photo Picker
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

  // 3. Populate Crest Pills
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

  // 4. Text Inputs Binding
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

  // Custom Color Pickers
  document.getElementById('picker-primary').addEventListener('input', (e) => { state.primary = e.target.value; updateLivePreview(); });
  document.getElementById('picker-secondary').addEventListener('input', (e) => { state.secondary = e.target.value; updateLivePreview(); });
  document.getElementById('picker-accent').addEventListener('input', (e) => { state.accent = e.target.value; updateLivePreview(); });

  // Style Cards
  document.querySelectorAll('.style-card').forEach(card => {
    card.addEventListener('click', () => {
      state.style = card.dataset.style;
      syncBuilderInputsFromState();
    });
  });

  // Step Navigation
  document.querySelectorAll('.step-tab').forEach(tab => {
    tab.addEventListener('click', () => setStep(tab.dataset.step));
  });
  document.querySelectorAll('.next-step').forEach(btn => {
    btn.addEventListener('click', () => setStep(btn.dataset.next));
  });
  document.querySelectorAll('.prev-step').forEach(btn => {
    btn.addEventListener('click', () => setStep(btn.dataset.prev));
  });

  // Crest Mode Toggle (Preset vs Upload)
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.crestMode = btn.dataset.crestMode;
      document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('crest-preset-controls').classList.toggle('hidden', state.crestMode !== 'preset');
      document.getElementById('crest-upload-controls').classList.toggle('hidden', state.crestMode !== 'upload');
      updateLivePreview();
    });
  });

  // Upload Handling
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

  // Quick Fill & Random Buttons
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

  // Generate Buttons
  document.getElementById('btn-generate-side').addEventListener('click', () => openGeneratedSite(true));
  document.getElementById('btn-generate-bottom').addEventListener('click', () => openGeneratedSite(true));

  // Toolbar Actions in Site View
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

  document.getElementById('btn-trigger-popup').addEventListener('click', () => {
    const nlModal = document.getElementById('newsletter-modal');
    const nlForm = document.getElementById('club-newsletter-form');
    const nlSuccess = document.getElementById('club-newsletter-success');
    if (nlForm) nlForm.classList.remove('hidden');
    if (nlSuccess) nlSuccess.classList.add('hidden');
    if (nlModal) nlModal.classList.remove('hidden');
  });

  document.getElementById('btn-export-html').addEventListener('click', exportStandaloneHTML);

  // Article Modal Close
  const artModal = document.getElementById('article-modal');
  document.getElementById('article-modal-close').addEventListener('click', () => artModal.classList.add('hidden'));
  artModal.addEventListener('click', (e) => { if (e.target === artModal) artModal.classList.add('hidden'); });

  syncBuilderInputsFromState();
}

document.addEventListener('DOMContentLoaded', initBuilderUI);
