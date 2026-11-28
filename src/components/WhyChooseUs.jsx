import { ShieldCheck, MessageSquare, CheckSquare } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import kioskGif from "../assets/gif/Piksel7.gif";

export default function WhyChooseUs() {
  const { lang } = useLanguage();
  const en = lang === "en";

  const reasons = en
    ? [
        {
          icon: ShieldCheck,
          color: "#53E5FF",
          title: "Price confirmed first",
          desc: "Admin confirms the rate, lock stock, or app plan before you pay.",
        },
        {
          icon: MessageSquare,
          color: "#FF5E6D",
          title: "Direct to Sipa admin",
          desc: "Every button prepares a WhatsApp draft tailored to the product you chose.",
        },
        {
          icon: CheckSquare,
          color: "#F59E0B",
          title: "Visible transaction proof",
          desc: "Open the testimonials section to view real transfer and DL/BGL delivery receipts.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          color: "#53E5FF",
          title: "Harga dikonfirmasi dulu",
          desc: "Admin mengonfirmasi harga, stok lock, atau paket akun sebelum kamu membayar.",
        },
        {
          icon: MessageSquare,
          color: "#FF5E6D",
          title: "Langsung ke admin Sipa",
          desc: "Tombol pada kartu menyiapkan pesan WhatsApp sesuai produk yang kamu pilih.",
        },
        {
          icon: CheckSquare,
          color: "#F59E0B",
          title: "Bukti transaksi bisa dilihat",
          desc: "Buka testimoni untuk melihat bukti transfer dan pengiriman DL/BGL.",
        },
      ];

  return (
    <section id="kenapa-sipa" className="section-block">
      <div className="container">
        <div className="why-box">
          <div className="why-left">
            <h2>
              {en ? (
                <>
                  Why Choose
                  <br />
                  <span className="hero-accent">Sipa Store?</span>
                </>
              ) : (
                <>
                  Kenapa Memilih
                  <br />
                  <span className="hero-accent">Sipa Store?</span>
                </>
              )}
            </h2>

            <img
              src={kioskGif}
              alt="Ilustrasi piksel kios Sipa Store"
              className="why-kiosk-img pixel-art"
            />
          </div>

          <ul className="why-list">
            {reasons.map(({ icon: Icon, color, title, desc }) => (
              <li key={title}>
                <span className="why-icon" style={{ color }}>
                  <Icon size={17} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
