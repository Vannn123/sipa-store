import { useState } from "react";
import { Globe, Menu, X, MessageSquare, ChevronDown } from "lucide-react";
import { siteConfig } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import logo from "../assets/images/logo.png";
import navPixelGif from "../assets/gif/Piksel1.gif";

export function Brand() {
  return (
    <a className="brand" href="#toko" aria-label="Sipa Store, beranda">
      <img src={logo} alt="" width="30" height="30" />
      <span>
        sipa store<span className="brand-dot">.</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLanguage, openModal } = useLanguage();
  const en = lang === "en";

  const links = [
    ["#toko", "Toko", "Store"],
    ["#akun-premium", "Akun premium", "Premium apps"],
    ["#cara-transaksi", "Cara transaksi", "How to order"],
    ["#testimoni", "Testimoni", "Testimonials"],
  ];

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />

        <nav
          aria-label={en ? "Main navigation" : "Navigasi utama"}
          className="nav-links"
        >
          {links.map(([href, idText, enText]) => (
            <a key={href} href={href}>
              {en ? enText : idText}
            </a>
          ))}
        </nav>

        {/* Animated Pixel Character GIF positioned in navbar between links/title and language switcher */}
        <div className="nav-pixel-accent" aria-hidden="true">
          <img src={navPixelGif} alt="" className="pixel-art" />
        </div>

        <div className="nav-actions">
          {/* Desktop segmented language control [Globe | ID | EN] */}
          <div
            className="lang-segmented"
            role="group"
            aria-label={en ? "Language selector" : "Pemilih bahasa"}
          >
            <button
              type="button"
              className="lang-globe-btn"
              onClick={openModal}
              title={en ? "Open language modal" : "Buka pilihan bahasa"}
              aria-label={en ? "Open language modal" : "Buka pilihan bahasa"}
            >
              <Globe size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`lang-pill ${lang === "id" ? "is-active" : ""}`}
              aria-pressed={lang === "id"}
              aria-label="Bahasa Indonesia"
              onClick={() => setLanguage("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`lang-pill ${lang === "en" ? "is-active" : ""}`}
              aria-pressed={lang === "en"}
              aria-label="English"
              onClick={() => setLanguage("en")}
            >
              EN
            </button>
          </div>

          <a
            className="btn btn-primary nav-chat-desktop"
            href={siteConfig.getWaLink(lang)}
            target="_blank"
            rel="noreferrer"
          >
            Chat admin
            <MessageSquare size={14} aria-hidden="true" />
          </a>

          {/* Mobile language button */}
          <button
            type="button"
            className="mobile-lang-trigger"
            onClick={openModal}
            aria-label={en ? "Change language" : "Ganti bahasa"}
          >
            <Globe size={14} aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
            <ChevronDown size={13} aria-hidden="true" />
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-controls="mobile-nav-drawer"
            aria-expanded={open}
            aria-label={
              open
                ? en
                  ? "Close menu"
                  : "Tutup menu"
                : en
                  ? "Open menu"
                  : "Buka menu"
            }
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer"
          aria-label={en ? "Mobile navigation" : "Navigasi mobile"}
        >
          {links.map(([href, idText, enText]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {en ? enText : idText}
            </a>
          ))}
          <a
            className="btn btn-primary"
            href={siteConfig.getWaLink(lang)}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Chat admin
            <MessageSquare size={15} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
