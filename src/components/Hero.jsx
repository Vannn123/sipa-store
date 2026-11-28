import { ArrowDown, ArrowUpRight, MessageSquare } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { siteConfig } from "../config/site";
import dlGif from "../assets/gif/Piksel5.gif";
import bglGif from "../assets/gif/Piksel4.gif";

function HeroBackdrop() {
  return (
    <svg
      className="hero-backdrop-svg"
      viewBox="0 0 1024 391"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Main crimson-burgundy radial atmosphere matching reference */}
        <radialGradient id="heroCrimsonGlow" cx="73%" cy="29%" r="62%">
          <stop offset="0%" stopColor="#4B141E" />
          <stop offset="36%" stopColor="#351018" />
          <stop offset="68%" stopColor="#1B0E11" />
          <stop offset="100%" stopColor="#120E0F" />
        </radialGradient>

        {/* Soft fade mask so pixel dot grid gently dissolves toward left & bottom */}
        <radialGradient id="heroDotsMaskGrad" cx="72%" cy="32%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="58%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <mask id="heroDotsMask">
          <rect width="1024" height="391" fill="url(#heroDotsMaskGrad)" />
        </mask>

        {/* Crisp 2px pixel dot matrix */}
        <pattern
          id="heroPixelDots"
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect
            x="12"
            y="12"
            width="2"
            height="2"
            fill="#8F3C4B"
            fillOpacity="0.42"
            shapeRendering="crispEdges"
          />
        </pattern>
      </defs>

      {/* Layer 1: Obsidian-to-crimson atmospheric gradient */}
      <rect width="1024" height="391" fill="url(#heroCrimsonGlow)" />

      {/* Layer 2: Masked pixel dot grid */}
      <rect
        width="1024"
        height="391"
        fill="url(#heroPixelDots)"
        mask="url(#heroDotsMask)"
      />

      {/* Layer 3: Crisp 16-bit crimson pixel plus sparkles */}
      <g shapeRendering="crispEdges">
        {/* Top center-left sparkle */}
        <rect x="414" y="79" width="5" height="17" fill="#A13B4B" />
        <rect x="408" y="85" width="17" height="5" fill="#A13B4B" />

        {/* Lower center-left mini sparkle */}
        <rect x="417" y="241" width="4" height="12" fill="#8C3141" />
        <rect x="413" y="245" width="12" height="4" fill="#8C3141" />

        {/* Far top-right sparkle */}
        <rect x="986" y="67" width="4" height="14" fill="#A13B4B" />
        <rect x="981" y="72" width="14" height="4" fill="#A13B4B" />
      </g>

      {/* Layer 4: Back dark-plum stepped pixel hill silhouette */}
      <path
        shapeRendering="crispEdges"
        fill="#261016"
        d="M0 391V350H38V338H76V344H132V358H198V352H234V338H282V322H338V308H388V292H416V280H506V292H542V316H612V324H628V308H676V300H744V286H816V278H906V294H952V312H1024V391Z"
      />

      {/* Layer 5: Front obsidian stepped pixel terrain */}
      <path
        shapeRendering="crispEdges"
        fill="#130C0E"
        d="M0 391V376H110V368H154V374H218V360H282V348H346V354H406V340H474V334H540V328H628V316H754V304H918V318H952V334H1024V391Z"
      />
    </svg>
  );
}

export default function Hero() {
  const { lang } = useLanguage();
  const en = lang === "en";

  return (
    <section id="toko" className="hero-band">
      <HeroBackdrop />

      <div className="container hero-grid">
        {/* Left copy column */}
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-dot" aria-hidden="true" />
            GROWTOPIA
          </div>

          <h1>
            {en ? (
              <>
                Buy &amp; sell
                <br />
                <span className="hero-accent">DL and BGL.</span>
              </>
            ) : (
              <>
                Jual beli
                <br />
                <span className="hero-accent">DL dan BGL.</span>
              </>
            )}
          </h1>

          <p>
            {en
              ? "Choose Diamond Lock or Blue Gem Lock. Ask our admin for current stock, price, and delivery steps."
              : "Pilih Diamond Lock atau Blue Gem Lock. Tanyakan stok, harga, dan cara kirim ke admin."}
          </p>

          <a className="hero-sublink" href="#akun-premium">
            {en ? "View premium apps" : "Lihat akun premium"}
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Right lock product cards column */}
        <div className="hero-cards-wrap">
          <div className="lock-cards-grid">
            {/* Diamond Lock Card */}
            <article className="lock-card lock-card-dl">
              <div className="lock-card-top">
                <div className="lock-art-box">
                  <span className="lock-badge lock-badge-desktop">DL</span>
                  <img
                    src={dlGif}
                    alt="Animasi piksel Diamond Lock Growtopia"
                    className="pixel-art"
                  />
                </div>
                <div className="lock-info">
                  <span className="lock-badge-mobile">DL</span>
                  <h3>Diamond Lock</h3>
                  <div className="lock-rate-bar">
                    <span>1 DL</span> = 100 World Locks
                  </div>
                </div>
              </div>

              <div className="lock-actions">
                <a
                  className="btn btn-primary"
                  href={siteConfig.getWaLink(lang, "buy-dl")}
                  target="_blank"
                  rel="noreferrer"
                >
                  {en ? "Buy DL" : "Beli DL"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  className="btn btn-secondary"
                  href={siteConfig.getWaLink(lang, "sell-dl")}
                  target="_blank"
                  rel="noreferrer"
                >
                  {en ? "Sell DL" : "Jual DL"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Blue Gem Lock Card */}
            <article className="lock-card lock-card-bgl">
              <div className="lock-card-top">
                <div className="lock-art-box">
                  <span className="lock-badge lock-badge-desktop">BGL</span>
                  <img
                    src={bglGif}
                    alt="Animasi piksel Blue Gem Lock Growtopia"
                    className="pixel-art"
                  />
                </div>
                <div className="lock-info">
                  <span className="lock-badge-mobile">BGL</span>
                  <h3>Blue Gem Lock</h3>
                  <div className="lock-rate-bar">
                    <span>1 BGL</span> = 100 Diamond Locks
                  </div>
                </div>
              </div>

              <div className="lock-actions">
                <a
                  className="btn btn-primary"
                  href={siteConfig.getWaLink(lang, "buy-bgl")}
                  target="_blank"
                  rel="noreferrer"
                >
                  {en ? "Buy BGL" : "Beli BGL"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  className="btn btn-secondary"
                  href={siteConfig.getWaLink(lang, "sell-bgl")}
                  target="_blank"
                  rel="noreferrer"
                >
                  {en ? "Sell BGL" : "Jual BGL"}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>

          <div className="hero-helper-note">
            <MessageSquare size={13} aria-hidden="true" />
            <span>
              {en
                ? "Check stock and rates via WhatsApp."
                : "Cek stok dan harga lewat WhatsApp."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
