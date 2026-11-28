import { MessageSquare } from "lucide-react";
import { siteConfig } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import { Brand } from "./Navbar";
import worldStripGif from "../assets/gif/Piksel2.gif";

export default function Footer() {
  const { lang } = useLanguage();
  const en = lang === "en";

  return (
    <>
      <section className="closing-band">
        <div className="container">
          <div className="closing-card">
            <div>
              <h2>{en ? "Need help?" : "Butuh bantuan?"}</h2>
              <p>
                {en
                  ? "Ask Sipa Store admin directly."
                  : "Tanya langsung ke admin Sipa Store."}
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={siteConfig.getWaLink(lang)}
              target="_blank"
              rel="noreferrer"
            >
              Chat admin
              <MessageSquare size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand-group">
              <Brand />
              <img
                src={worldStripGif}
                alt=""
                aria-hidden="true"
                className="footer-world-gif pixel-art"
              />
            </div>

            <nav
              className="footer-links"
              aria-label={en ? "Footer navigation" : "Navigasi footer"}
            >
              <a href="#akun-premium">
                {en ? "Premium apps" : "Akun premium"}
              </a>
              <a href="#faq">FAQ</a>
              <a
                href={siteConfig.whatsappChannel}
                target="_blank"
                rel="noreferrer"
              >
                {en ? "WhatsApp Channel" : "Saluran WhatsApp"}
              </a>
            </nav>
          </div>
          <div className="footer-bottom">© Sipa Store</div>
        </div>
      </footer>
    </>
  );
}
