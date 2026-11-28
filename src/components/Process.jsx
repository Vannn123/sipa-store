import { MessageSquare, MousePointerClick, CheckCheck, Receipt } from "lucide-react";
import { siteConfig } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import orderGif from "../assets/gif/Piksel6.gif";

export default function Process() {
  const { lang } = useLanguage();
  const en = lang === "en";

  const steps = en
    ? [
        {
          num: "01",
          icon: MousePointerClick,
          color: "#FF5E6D",
          title: "Select product",
          desc: "Choose Buy or Sell for locks, or Ask for plans for premium apps.",
        },
        {
          num: "02",
          icon: CheckCheck,
          color: "#53E5FF",
          title: "Confirm details",
          desc: "Confirm the price, stock availability, and next steps with admin.",
        },
        {
          num: "03",
          icon: Receipt,
          color: "#FF6B79",
          title: "Save receipt",
          desc: "Follow admin instructions and save your transaction receipt.",
        },
      ]
    : [
        {
          num: "01",
          icon: MousePointerClick,
          color: "#FF5E6D",
          title: "Pilih produk",
          desc: "Pilih Beli atau Jual untuk lock, atau Tanya paket untuk akun premium.",
        },
        {
          num: "02",
          icon: CheckCheck,
          color: "#53E5FF",
          title: "Konfirmasi detail",
          desc: "Konfirmasi harga, ketersediaan, dan langkah berikutnya ke admin.",
        },
        {
          num: "03",
          icon: Receipt,
          color: "#FF6B79",
          title: "Simpan bukti",
          desc: "Ikuti petunjuk admin dan simpan bukti transaksi.",
        },
      ];

  return (
    <section id="cara-transaksi" className="section-block">
      <div className="container process-grid">
        <div className="process-intro">
          <h2>{en ? "How to order" : "Cara transaksi"}</h2>
          <p>
            {en
              ? "Every transaction starts with a chat to Sipa admin."
              : "Setiap transaksi dimulai dengan chat ke admin Sipa."}
          </p>

          <div className="process-bottom-row">
            <a
              className="btn btn-secondary process-desktop-cta"
              href={siteConfig.getWaLink(lang)}
              target="_blank"
              rel="noreferrer"
            >
              {en ? "Ask admin" : "Tanya admin"}
              <MessageSquare size={14} aria-hidden="true" />
            </a>

            <img
              src={orderGif}
              alt="Ilustrasi piksel peti item dan bukti transaksi"
              className="process-art-img pixel-art"
            />
          </div>
        </div>

        <div>
          <ol className="process-steps-grid">
            {steps.map(({ num, icon: Icon, color, title, desc }) => (
              <li key={num} className="process-step-card">
                <div className="process-step-head">
                  <span className="process-step-icon" style={{ color }}>
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="process-step-num">{num}</span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <a
            className="btn btn-secondary process-mobile-cta"
            href={siteConfig.getWaLink(lang)}
            target="_blank"
            rel="noreferrer"
          >
            {en ? "Ask admin" : "Tanya admin"}
            <MessageSquare size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
