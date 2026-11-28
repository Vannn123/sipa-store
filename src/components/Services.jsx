import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Search,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { siteConfig } from "../config/site";
import { premiumAppsData } from "../data/premiumApps";

export default function Services() {
  const { lang } = useLanguage();
  const en = lang === "en";

  const [showAll, setShowAll] = useState(false);
  const [query, setQuery] = useState("");
  const [activeApp, setActiveApp] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("");

  const featuredApps = premiumAppsData.filter((app) => app.featured);

  const visibleApps = showAll
    ? premiumAppsData.filter((app) => {
        const q = query.trim().toLowerCase();
        if (!q) return true;
        return `${app.name} ${app.categoryId} ${app.categoryEn}`
          .toLowerCase()
          .includes(q);
      })
    : featuredApps;

  const openDetail = (app) => {
    setActiveApp(app);
    setSelectedPlan("");
  };

  const closeDetail = () => {
    setActiveApp(null);
    setSelectedPlan("");
  };

  useEffect(() => {
    if (!activeApp) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeDetail();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeApp]);

  return (
    <section id="akun-premium" className="section-block">
      <div className="container">
        {/* Section Header + "Tampilkan semua akun premium" button above the 5 cards */}
        <div className="premium-header-row">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2>{en ? "Premium apps" : "Akun premium"}</h2>
            <p>
              {en
                ? "Tap any app to view plans, prices, warranty, and notes."
                : "Klik aplikasi untuk melihat daftar paket, harga, dan ketentuan."}
            </p>
          </div>

          <button
            type="button"
            className="btn btn-secondary premium-toggle-btn"
            aria-expanded={showAll}
            onClick={() => {
              setShowAll((prev) => !prev);
              if (showAll) setQuery("");
            }}
          >
            <LayoutGrid size={15} aria-hidden="true" />
            <span>
              {showAll
                ? en
                  ? "Show top 5 apps"
                  : "Tampilkan ringkas (5)"
                : en
                  ? `Show all premium apps (${premiumAppsData.length})`
                  : `Tampilkan semua akun premium (${premiumAppsData.length})`}
            </span>
            {showAll ? (
              <ChevronUp size={15} aria-hidden="true" />
            ) : (
              <ChevronDown size={15} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Optional quick search bar when viewing all 18 premium apps */}
        {showAll && (
          <div className="premium-search-bar">
            <label className="premium-search-field">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  en
                    ? "Search apps (Netflix, Spotify, Vidio, Gemini...)"
                    : "Cari aplikasi (Netflix, Spotify, Vidio, Gemini...)"
                }
                aria-label={en ? "Search premium apps" : "Cari akun premium"}
              />
            </label>
            <span className="premium-search-count">
              {en
                ? `${visibleApps.length} of ${premiumAppsData.length} apps`
                : `${visibleApps.length} dari ${premiumAppsData.length} aplikasi`}
            </span>
          </div>
        )}

        {/* Cards Grid: 5 columns in compact showcase, 4 columns in full catalog */}
        <div
          className={`premium-grid ${showAll ? "premium-grid-all" : "premium-grid-featured"}`}
        >
          {visibleApps.map((app) => (
            <button
              key={app.id}
              type="button"
              className="premium-card premium-card-clickable"
              style={{ "--card-accent": app.accent }}
              onClick={() => openDetail(app)}
              aria-label={
                en
                  ? `View plans and details for ${app.name}`
                  : `Lihat detail dan paket ${app.name}`
              }
            >
              <span
                className="premium-art"
                style={{ background: app.stageBg }}
              >
                <span className="premium-logo-frame">
                  <img
                    src={app.logo}
                    alt={`Logo ${app.name}`}
                    className="premium-logo-img"
                    loading="lazy"
                  />
                </span>
              </span>

              <span className="premium-meta">
                <span className="premium-card-name">{app.name}</span>
                <span className="premium-card-cat">
                  {en ? app.categoryEn : app.categoryId}
                </span>
              </span>

              <span className="premium-card-foot">
                <span className="premium-start-price">
                  {en ? "From " : "Mulai "}
                  <strong>{app.startingPrice}</strong>
                </span>
                <span className="premium-detail-cue">
                  {en ? "Details" : "Detail"}
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>

        {showAll && visibleApps.length === 0 && (
          <div className="premium-empty">
            <p>
              {en
                ? "No matching app found. Try another keyword."
                : "Aplikasi tidak ditemukan. Coba kata kunci lain."}
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setQuery("")}
            >
              {en ? "Reset search" : "Reset pencarian"}
            </button>
          </div>
        )}
      </div>

      {/* Large Centered Product Detail Modal Card */}
      {activeApp && (
        <div
          className="detail-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          onClick={closeDetail}
        >
          <div
            className="detail-modal-card"
            style={{ "--card-accent": activeApp.accent }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="welcome-top-stripe" aria-hidden="true">
              <span className="welcome-top-stripe-cyan" />
              <span
                className="welcome-top-stripe-red"
                style={{ background: activeApp.accent }}
              />
            </div>

            {/* Modal Header */}
            <div className="detail-modal-head">
              <div className="detail-modal-brand">
                <span className="detail-modal-logo">
                  <img src={activeApp.logo} alt={`Logo ${activeApp.name}`} />
                </span>
                <div>
                  <div className="detail-modal-kicker">
                    <Sparkles size={11} aria-hidden="true" />
                    <span>{en ? activeApp.categoryEn : activeApp.categoryId}</span>
                  </div>
                  <h3 id="detail-modal-title">{activeApp.name}</h3>
                </div>
              </div>

              <button
                type="button"
                className="welcome-close"
                onClick={closeDetail}
                aria-label={en ? "Close product details" : "Tutup detail produk"}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  shapeRendering="crispEdges"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="2" height="2" />
                  <rect x="4" y="4" width="2" height="2" />
                  <rect x="6" y="6" width="2" height="2" />
                  <rect x="8" y="8" width="2" height="2" />
                  <rect x="10" y="10" width="2" height="2" />
                  <rect x="10" y="2" width="2" height="2" />
                  <rect x="8" y="4" width="2" height="2" />
                  <rect x="4" y="8" width="2" height="2" />
                  <rect x="2" y="10" width="2" height="2" />
                </svg>
              </button>
            </div>

            {/* Modal Scrollable Body: Pricing Tiers + Notes */}
            <div className="detail-modal-body">
              <div className="detail-plans-wrap">
                {activeApp.groups.map((group) => (
                  <div key={group.titleId} className="detail-plan-group">
                    <div className="detail-group-title">
                      {en ? group.titleEn : group.titleId}
                    </div>
                    <div className="detail-plan-list">
                      {group.plans.map((plan) => {
                        const planText = `${en ? group.titleEn : group.titleId} - ${en ? plan.labelEn : plan.labelId} (${plan.price})`;
                        const isSelected = selectedPlan === planText;
                        const badge = en ? plan.badgeEn : plan.badgeId;

                        return (
                          <button
                            key={`${group.titleId}-${plan.labelId}-${plan.price}`}
                            type="button"
                            className={`detail-plan-row ${isSelected ? "is-selected" : ""}`}
                            onClick={() =>
                              setSelectedPlan(isSelected ? "" : planText)
                            }
                            aria-pressed={isSelected}
                          >
                            <span className="detail-plan-left">
                              <span className="detail-plan-radio" aria-hidden="true" />
                              <span className="detail-plan-label">
                                {en ? plan.labelEn : plan.labelId}
                              </span>
                              {badge && (
                                <span className="detail-plan-badge">{badge}</span>
                              )}
                            </span>
                            <span className="detail-plan-price">{plan.price}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Product Notes & Warranty */}
              {(en ? activeApp.notesEn : activeApp.notesId)?.length > 0 && (
                <div className="detail-notes-box">
                  <div className="detail-notes-title">
                    {en ? "Notes & Terms" : "Catatan & Ketentuan"}
                  </div>
                  <ul className="detail-notes-list">
                    {(en ? activeApp.notesEn : activeApp.notesId).map((note) => (
                      <li key={note}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sticky Footer with Tanya Paket CTA -> Sipa Store WA */}
            <div className="detail-modal-footer">
              <div className="detail-footer-hint">
                {selectedPlan ? (
                  <>
                    <span className="detail-hint-label">
                      {en ? "Selected plan:" : "Paket dipilih:"}
                    </span>
                    <strong className="detail-hint-value">{selectedPlan}</strong>
                  </>
                ) : (
                  <span className="detail-hint-label">
                    {en
                      ? "Tap a plan above to include it, or ask admin directly."
                      : "Klik salah satu paket di atas atau langsung tanya ke admin."}
                  </span>
                )}
              </div>

              <a
                className="btn btn-primary detail-cta-btn"
                href={siteConfig.getPremiumWaLink(
                  lang,
                  activeApp.name,
                  selectedPlan,
                )}
                target="_blank"
                rel="noreferrer"
              >
                {en ? "Ask for plan" : "Tanya paket"}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
