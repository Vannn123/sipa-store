import { useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import welcomeGif from "../assets/gif/Tampilan Welcome.gif";
import sipaLogo from "../assets/images/logo.png";

function PixelFlagID() {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 28 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="28" height="20" fill="#18080D" />
      <rect x="1" y="1" width="26" height="9" fill="#E62B42" />
      <rect x="1" y="1" width="26" height="2" fill="#FF4D60" />
      <rect x="1" y="1" width="12" height="1" fill="#FF8C97" />
      <rect x="22" y="8" width="5" height="2" fill="#B81B30" />
      <rect x="1" y="10" width="26" height="9" fill="#FFF7F8" />
      <rect x="1" y="10" width="26" height="1" fill="#FFFFFF" />
      <rect x="1" y="18" width="26" height="1" fill="#DDD0D5" />
      <rect x="22" y="16" width="5" height="3" fill="#D4C4CA" />
    </svg>
  );
}

function PixelFlagEN() {
  return (
    <svg
      width="28"
      height="20"
      viewBox="0 0 28 20"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="28" height="20" fill="#090710" />
      <rect x="1" y="1" width="26" height="18" fill="#143B9E" />
      <rect x="1" y="1" width="26" height="2" fill="#1D4ED8" />
      <rect x="1" y="17" width="26" height="2" fill="#0E2B78" />
      <rect x="1" y="1" width="4" height="1" fill="#F8FAFC" />
      <rect x="1" y="2" width="6" height="1" fill="#F8FAFC" />
      <rect x="2" y="3" width="6" height="1" fill="#F8FAFC" />
      <rect x="4" y="4" width="6" height="1" fill="#F8FAFC" />
      <rect x="6" y="5" width="6" height="1" fill="#F8FAFC" />
      <rect x="8" y="6" width="4" height="1" fill="#F8FAFC" />
      <rect x="10" y="7" width="2" height="1" fill="#F8FAFC" />
      <rect x="23" y="1" width="4" height="1" fill="#F8FAFC" />
      <rect x="21" y="2" width="6" height="1" fill="#F8FAFC" />
      <rect x="20" y="3" width="6" height="1" fill="#F8FAFC" />
      <rect x="18" y="4" width="6" height="1" fill="#F8FAFC" />
      <rect x="16" y="5" width="6" height="1" fill="#F8FAFC" />
      <rect x="16" y="6" width="4" height="1" fill="#F8FAFC" />
      <rect x="16" y="7" width="2" height="1" fill="#F8FAFC" />
      <rect x="10" y="12" width="2" height="1" fill="#F8FAFC" />
      <rect x="8" y="13" width="4" height="1" fill="#F8FAFC" />
      <rect x="6" y="14" width="6" height="1" fill="#F8FAFC" />
      <rect x="4" y="15" width="6" height="1" fill="#F8FAFC" />
      <rect x="2" y="16" width="6" height="1" fill="#F8FAFC" />
      <rect x="1" y="17" width="6" height="1" fill="#F8FAFC" />
      <rect x="1" y="18" width="4" height="1" fill="#F8FAFC" />
      <rect x="16" y="12" width="2" height="1" fill="#F8FAFC" />
      <rect x="16" y="13" width="4" height="1" fill="#F8FAFC" />
      <rect x="16" y="14" width="6" height="1" fill="#F8FAFC" />
      <rect x="18" y="15" width="6" height="1" fill="#F8FAFC" />
      <rect x="20" y="16" width="6" height="1" fill="#F8FAFC" />
      <rect x="21" y="17" width="6" height="1" fill="#F8FAFC" />
      <rect x="23" y="18" width="4" height="1" fill="#F8FAFC" />
      <rect x="1" y="1" width="2" height="1" fill="#E62B42" />
      <rect x="3" y="2" width="2" height="1" fill="#E62B42" />
      <rect x="5" y="3" width="2" height="1" fill="#E62B42" />
      <rect x="7" y="4" width="2" height="1" fill="#E62B42" />
      <rect x="9" y="5" width="2" height="1" fill="#E62B42" />
      <rect x="11" y="6" width="1" height="1" fill="#E62B42" />
      <rect x="25" y="1" width="2" height="1" fill="#E62B42" />
      <rect x="23" y="2" width="2" height="1" fill="#E62B42" />
      <rect x="21" y="3" width="2" height="1" fill="#E62B42" />
      <rect x="19" y="4" width="2" height="1" fill="#E62B42" />
      <rect x="17" y="5" width="2" height="1" fill="#E62B42" />
      <rect x="16" y="6" width="1" height="1" fill="#E62B42" />
      <rect x="11" y="13" width="1" height="1" fill="#E62B42" />
      <rect x="9" y="14" width="2" height="1" fill="#E62B42" />
      <rect x="7" y="15" width="2" height="1" fill="#E62B42" />
      <rect x="5" y="16" width="2" height="1" fill="#E62B42" />
      <rect x="3" y="17" width="2" height="1" fill="#E62B42" />
      <rect x="1" y="18" width="2" height="1" fill="#E62B42" />
      <rect x="16" y="13" width="1" height="1" fill="#E62B42" />
      <rect x="17" y="14" width="2" height="1" fill="#E62B42" />
      <rect x="19" y="15" width="2" height="1" fill="#E62B42" />
      <rect x="21" y="16" width="2" height="1" fill="#E62B42" />
      <rect x="23" y="17" width="2" height="1" fill="#E62B42" />
      <rect x="25" y="18" width="2" height="1" fill="#E62B42" />
      <rect x="12" y="1" width="4" height="18" fill="#FFFFFF" />
      <rect x="1" y="8" width="26" height="4" fill="#FFFFFF" />
      <rect x="13" y="1" width="2" height="18" fill="#FF3B4E" />
      <rect x="1" y="9" width="26" height="2" fill="#FF3B4E" />
      <rect x="1" y="1" width="26" height="1" fill="#FFFFFF" fillOpacity="0.16" />
      <rect x="1" y="18" width="26" height="1" fill="#000000" fillOpacity="0.18" />
    </svg>
  );
}

function PixelChevron({ color = "#FFFFFF" }) {
  return (
    <svg
      width="8"
      height="14"
      viewBox="0 0 8 14"
      shapeRendering="crispEdges"
      fill={color}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="2.5" height="2.5" />
      <rect x="2.5" y="2.5" width="2.5" height="2.5" />
      <rect x="5" y="5" width="2.5" height="4" />
      <rect x="2.5" y="9" width="2.5" height="2.5" />
      <rect x="0" y="11.5" width="2.5" height="2.5" />
    </svg>
  );
}

export default function LanguageModal() {
  const { lang, setLanguage, hasEntered, showModal, closeModal } = useLanguage();

  useEffect(() => {
    if (!showModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape" && hasEntered) closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showModal, hasEntered, closeModal]);

  if (!showModal) return null;

  const isEn = lang === "en";

  return (
    <div
      className={`welcome-overlay ${!hasEntered ? "welcome-entry-gate" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-lang-title"
      onClick={hasEntered ? closeModal : undefined}
    >
      <div className="welcome-card" onClick={(e) => e.stopPropagation()}>
        <div className="welcome-top-stripe" aria-hidden="true">
          <span className="welcome-top-stripe-cyan" />
          <span className="welcome-top-stripe-red" />
        </div>

        <div className="welcome-body">
          {/* Header: Real Sipa Store Logo + Optional Close Button (when reopened from Navbar) */}
          <div className="welcome-head">
            <div className="welcome-brand">
              <img
                src={sipaLogo}
                alt="Logo Sipa Store"
                width="30"
                height="30"
                className="welcome-brand-logo"
              />
              <span>
                sipa store<span className="brand-dot">.</span>
              </span>
            </div>

            {hasEntered && (
              <button
                type="button"
                className="welcome-close"
                onClick={closeModal}
                aria-label="Tutup pilihan bahasa / Close language picker"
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
            )}
          </div>

          {/* Animated Welcome Sipa Store Illustration Stage */}
          <div className="welcome-stage">
            <img
              src={welcomeGif}
              alt="Ilustrasi piksel Sipa Store dengan Diamond Lock dan Blue Gem Lock"
              className="pixel-art"
            />
          </div>

          {/* Title & Bilingual Subtitle */}
          <div className="welcome-copy">
            <div className="welcome-kicker">
              <span className="kicker-dot" aria-hidden="true" />
              SELAMAT DATANG · WELCOME
            </div>
            <h2 id="welcome-lang-title">
              Pilih bahasa dulu<span className="hero-accent">.</span>
            </h2>
            <p className="welcome-sub-primary">
              Pilih bahasa untuk langsung masuk ke Sipa Store.
            </p>
            <p className="welcome-sub-secondary">
              Select your preferred language to enter Sipa Store.
            </p>
          </div>

          {/* Direct 1-Click Option Cards */}
          <div className="welcome-options">
            <button
              type="button"
              onClick={() => setLanguage("id")}
              className={`welcome-option ${!isEn ? "welcome-option-primary" : "welcome-option-secondary"}`}
            >
              <span className="welcome-flag-box">
                <PixelFlagID />
              </span>
              <span className="welcome-option-text">
                <span className="welcome-option-title">
                  Bahasa Indonesia
                  <span className="welcome-lang-tag">ID</span>
                </span>
                <span className="welcome-option-desc">
                  Lanjut belanja DL, BGL &amp; akun premium
                </span>
              </span>
              <PixelChevron color={!isEn ? "#FFFFFF" : "#9E8D94"} />
            </button>

            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`welcome-option ${isEn ? "welcome-option-primary" : "welcome-option-secondary"}`}
            >
              <span className="welcome-flag-box">
                <PixelFlagEN />
              </span>
              <span className="welcome-option-text">
                <span className="welcome-option-title">
                  English
                  <span className="welcome-lang-tag">EN</span>
                </span>
                <span className="welcome-option-desc">
                  Continue browsing DL, BGL &amp; premium apps
                </span>
              </span>
              <PixelChevron color={isEn ? "#FFFFFF" : "#9E8D94"} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
