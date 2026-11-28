import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  ShieldCheck,
} from "lucide-react";
import { testimonialsData } from "../data/testimonials";
import { siteConfig } from "../config/site";
import { useLanguage } from "../context/LanguageContext";

import avM1 from "../assets/avatars/avatar_cowok_01.png";
import avF1 from "../assets/avatars/avatar_cewek_01.png";
import avM2 from "../assets/avatars/avatar_cowok_02.png";
import avF2 from "../assets/avatars/avatar_cewek_02.png";
import avM3 from "../assets/avatars/avatar_cowok_03.png";
import avF3 from "../assets/avatars/avatar_cewek_03.png";
import avM4 from "../assets/avatars/avatar_cowok_04.png";
import avF4 from "../assets/avatars/avatar_cewek_04.png";
import avM5 from "../assets/avatars/avatar_cowok_05.png";
import avF5 from "../assets/avatars/avatar_cewek_05.png";
import avM6 from "../assets/avatars/avatar_cowok_06.png";
import avF6 from "../assets/avatars/avatar_cewek_06.png";
import avM7 from "../assets/avatars/avatar_cowok_07.png";
import avF7 from "../assets/avatars/avatar_cewek_07.png";
import avM8 from "../assets/avatars/avatar_cowok_08.png";
import avF8 from "../assets/avatars/avatar_cewek_08.png";

const pixelAvatars = [
  avM1,
  avF1,
  avM2,
  avF2,
  avM3,
  avF3,
  avM4,
  avF4,
  avM5,
  avF5,
  avM6,
  avF6,
  avM7,
  avF7,
  avM8,
  avF8,
];

const PAGE_SIZE = 3;

export default function Testimonials() {
  const { lang } = useLanguage();
  const en = lang === "en";
  const [page, setPage] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const totalItems = testimonialsData.length;
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);
  const startIdx = (page - 1) * PAGE_SIZE;
  const currentItems = testimonialsData.slice(startIdx, startIdx + PAGE_SIZE);
  const rangeStart = startIdx + 1;
  const rangeEnd = Math.min(startIdx + PAGE_SIZE, totalItems);

  const selected = selectedIndex >= 0 ? testimonialsData[selectedIndex] : null;
  const selectedAvatar =
    selectedIndex >= 0 ? pixelAvatars[selectedIndex % pixelAvatars.length] : null;

  useEffect(() => {
    if (selectedIndex < 0) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(-1);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((i) => (i > 0 ? i - 1 : i));
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((i) => (i < totalItems - 1 ? i + 1 : i));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, totalItems]);

  return (
    <section id="testimoni" className="section-block">
      <div className="container">
        <div className="testi-header">
          <div>
            <h2>{en ? "Player testimonials" : "Testimoni pemain"}</h2>
            <p style={{ marginTop: 6, fontSize: "13.5px" }}>
              {en
                ? "Transfer and DL/BGL delivery proof from the Sipa Store archive."
                : "Bukti transfer dan pengiriman DL/BGL dari arsip Sipa Store."}
            </p>
          </div>

          <a
            className="testi-ig-link testi-ig-desktop"
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={15} aria-hidden="true" />
            {en ? "View on Instagram" : "Lihat di Instagram"}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="testi-grid">
          {currentItems.map((item, offset) => {
            const globalIdx = startIdx + offset;
            const avatarSrc = pixelAvatars[globalIdx % pixelAvatars.length];
            const labelNumber = String(item.id).padStart(2, "0");

            return (
              <button
                key={item.id}
                type="button"
                className="testi-card"
                onClick={() => setSelectedIndex(globalIdx)}
                aria-label={
                  en
                    ? `View transaction receipt #${labelNumber}`
                    : `Lihat bukti transaksi #${labelNumber}`
                }
              >
                <span className="testi-card-top">
                  <span className="testi-thumb">
                    <img
                      src={avatarSrc}
                      alt=""
                      aria-hidden="true"
                      className="pixel-art"
                    />
                  </span>
                  <span>
                    <span className="testi-card-title">
                      {en
                        ? `Archive receipt #${labelNumber}`
                        : `Arsip bukti #${labelNumber}`}
                    </span>
                    <span className="testi-card-sub">
                      {en
                        ? "Transfer & delivery proof"
                        : "Bukti transfer & pengiriman"}
                    </span>
                  </span>
                </span>

                <span className="testi-card-footer">
                  <span>{en ? "View receipt" : "Lihat bukti"}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>

        <div className="testi-pagination-bar">
          <div className="testi-count">
            {en
              ? `Showing ${rangeStart}–${rangeEnd} of ${totalItems} receipts`
              : `Menampilkan ${rangeStart}–${rangeEnd} dari ${totalItems} bukti`}
          </div>

          <nav
            className="pagination-group"
            aria-label={
              en ? "Testimonials pagination" : "Navigasi halaman testimoni"
            }
          >
            <button
              type="button"
              className="page-btn"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label={en ? "Previous page" : "Halaman sebelumnya"}
            >
              <ArrowLeft size={14} aria-hidden="true" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => {
              const num = idx + 1;
              return (
                <button
                  key={num}
                  type="button"
                  className={`page-btn page-num-btn ${page === num ? "is-active" : ""}`}
                  aria-current={page === num ? "page" : undefined}
                  onClick={() => setPage(num)}
                >
                  {num}
                </button>
              );
            })}

            <span className="mobile-page-label">
              {en
                ? `Page ${page} of ${totalPages}`
                : `Halaman ${page} dari ${totalPages}`}
            </span>

            <button
              type="button"
              className="page-btn"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label={en ? "Next page" : "Halaman berikutnya"}
            >
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </nav>
        </div>

        <div style={{ textAlign: "center" }}>
          <a
            className="testi-ig-link testi-ig-mobile"
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={15} aria-hidden="true" />
            {en ? "View on Instagram" : "Lihat di Instagram"}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Centered Testimonial Proof Modal Card */}
      {selected && (
        <div
          className="proof-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          onClick={() => setSelectedIndex(-1)}
        >
          <div
            className="proof-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="welcome-top-stripe" aria-hidden="true">
              <span className="welcome-top-stripe-cyan" />
              <span className="welcome-top-stripe-red" />
            </div>

            <div className="proof-modal-head">
              <div className="proof-modal-identity">
                <span className="proof-modal-avatar">
                  <img
                    src={selectedAvatar}
                    alt=""
                    aria-hidden="true"
                    className="pixel-art"
                  />
                </span>
                <div>
                  <h3 id="proof-modal-title">
                    {en
                      ? `Archive receipt #${String(selected.id).padStart(2, "0")}`
                      : `Arsip bukti #${String(selected.id).padStart(2, "0")}`}
                  </h3>
                  <div className="proof-modal-badge">
                    <ShieldCheck size={13} aria-hidden="true" />
                    <span>
                      {en
                        ? "Sipa Store archive · Transfer & delivery"
                        : "Arsip Sipa Store · Bukti transfer & kirim"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="welcome-close"
                onClick={() => setSelectedIndex(-1)}
                aria-label={en ? "Close receipt preview" : "Tutup preview bukti"}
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

            <div className="proof-modal-stage">
              <img
                src={selected.image}
                alt={
                  en
                    ? `Sipa Store transaction receipt #${selected.id}`
                    : `Bukti transaksi Sipa Store #${selected.id}`
                }
              />
            </div>

            <div className="proof-modal-footer">
              <div className="proof-modal-meta">
                <span>
                  {en
                    ? `Receipt ${selectedIndex + 1} of ${totalItems}`
                    : `Bukti ${selectedIndex + 1} dari ${totalItems}`}
                </span>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="proof-modal-ig"
                >
                  @sipastore.gt
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              <div className="proof-modal-nav">
                <button
                  type="button"
                  className="page-btn"
                  disabled={selectedIndex <= 0}
                  onClick={() => setSelectedIndex((i) => Math.max(0, i - 1))}
                  aria-label={en ? "Previous receipt" : "Bukti sebelumnya"}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="page-btn"
                  disabled={selectedIndex >= totalItems - 1}
                  onClick={() =>
                    setSelectedIndex((i) => Math.min(totalItems - 1, i + 1))
                  }
                  aria-label={en ? "Next receipt" : "Bukti berikutnya"}
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
