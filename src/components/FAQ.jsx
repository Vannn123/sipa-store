import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import faqGif from "../assets/gif/Piksel8.gif";

export default function FAQ() {
  const { lang } = useLanguage();
  const en = lang === "en";
  const [openIndex, setOpenIndex] = useState(0);

  const items = en
    ? [
        [
          "How do I buy or sell DL/BGL?",
          "Tap Buy or Sell on the lock card. WhatsApp opens with a prepared message draft. Confirm the quantity, price, and delivery method with our admin.",
        ],
        [
          "Where can I check stock and prices?",
          "Contact Sipa Store admin directly via WhatsApp or check our WhatsApp channel for updates. Rates and stock follow current market availability.",
        ],
        [
          "How do I order a premium app?",
          "Tap Ask for plans on Spotify, Netflix, YouTube Premium, or Canva Pro. Admin will share available plans, duration, and pricing.",
        ],
        [
          "When will my order be processed?",
          "Orders are processed right after payment and transaction details are confirmed with our admin.",
        ],
        [
          "Are premium accounts covered by a warranty?",
          "Warranty terms vary by app and plan duration. Ask our admin about warranty coverage before confirming your order.",
        ],
      ]
    : [
        [
          "Bagaimana cara beli atau jual DL/BGL?",
          "Tekan Beli atau Jual pada kartu lock. WhatsApp membuka draf pesan. Konfirmasi jumlah, harga, dan cara pengiriman kepada admin.",
        ],
        [
          "Di mana bisa cek stok dan harga?",
          "Hubungi admin lewat tombol WhatsApp atau pantau saluran WhatsApp Sipa Store. Harga dan stok mengikuti ketersediaan terkini.",
        ],
        [
          "Bagaimana cara pesan akun premium?",
          "Pilih tombol Tanya paket pada kartu Spotify, Netflix, YouTube Premium, atau Canva Pro. Admin akan menginformasikan paket dan durasi yang tersedia.",
        ],
        [
          "Kapan pesanan diproses?",
          "Pesanan diproses setelah detail produk, stok, dan pembayaran dikonfirmasi bersama admin Sipa Store.",
        ],
        [
          "Apakah akun premium bergaransi?",
          "Ketentuan garansi mengikuti jenis aplikasi dan paket yang dipilih. Tanyakan detail garansi ke admin sebelum membayar.",
        ],
      ];

  return (
    <section id="faq" className="section-block">
      <div className="container faq-grid">
        <div className="faq-list">
          {items.map(([question, answer], idx) => {
            const isOpen = openIndex === idx;
            return (
              <details key={question} open={isOpen}>
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIndex(isOpen ? -1 : idx);
                  }}
                >
                  <span>{question}</span>
                  <span className="faq-toggle-icon" aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </summary>
                {isOpen && <div className="faq-answer">{answer}</div>}
              </details>
            );
          })}
        </div>

        <div className="faq-side">
          <h2>{en ? "FAQ" : "Tanya jawab"}</h2>
          <p>
            {en
              ? "Quick answers about locks and premium accounts."
              : "Jawaban seputar lock dan akun premium."}
          </p>
          <img
            src={faqGif}
            alt="Ilustrasi piksel tanda tanya FAQ"
            className="faq-art-img pixel-art"
          />
        </div>
      </div>
    </section>
  );
}
