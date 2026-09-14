// Konfigurasi Kontak & Sosial Media Sipa Store
// Cukup ubah nomor WhatsApp & link Instagram di sini, seluruh tombol di website akan otomatis berubah!

export const siteConfig = {
  // Masukkan nomor WhatsApp admin kamu diawali dengan kode negara (contoh: 6281234567890)
  whatsappNumber: "6281377136411",

  // Link Instagram toko kamu
  instagramUrl: "https://www.instagram.com/sipastore.gt?igsi=cDl5aTluYmtlaHJj",

  // Link Saluran / Channel WhatsApp
  whatsappChannel: "https://whatsapp.com/channel/0029VazgpNuE50UbUEFeqf2y",

  // ===== WA Link Generator =====
  // Menghasilkan link WhatsApp dengan pesan otomatis sesuai bahasa & jenis layanan
  //
  // lang    : "id" | "en"
  // service : "general" | "premium" | "dl-bgl" | "convert-pulsa" | "convert-crypto" | "midman" | "qris"
  getWaLink: (lang = "id", service = "general") => {
    const messages = {
      id: {
        general:         "Halo Admin Sipa Store, saya ingin bertransaksi 😊",
        premium:         "Halo Admin Sipa Store, saya ingin membeli Aplikasi Premium (Spotify/Netflix/YouTube Premium/Canva Pro). Mohon info harga & cara ordernya ya 🙏",
        "dl-bgl":        "Halo Admin Sipa Store, saya ingin jual/beli DL atau BGL Growtopia. Bisa info harga & stok terbaru? 🎮",
        "convert-pulsa": "Halo Admin Sipa Store, saya ingin convert pulsa. Boleh info rate & ketentuannya? 📱",
        "convert-crypto":"Halo Admin Sipa Store, saya ingin convert PayPal / Crypto ke Rupiah. Bisa minta info rate hari ini? 💰",
        midman:          "Halo Admin Sipa Store, saya membutuhkan jasa Midman / Rekber. Apakah admin bisa bantu? 🛡️",
        qris:            "Halo Admin Sipa Store, saya ingin transaksi via Scan QRIS. Boleh minta prosedurnya? 🔳",
      },
      en: {
        general:         "Hello Sipa Store Admin, I'd like to make a transaction 😊",
        premium:         "Hello Sipa Store Admin, I'm interested in purchasing a Premium App subscription (Spotify / Netflix / YouTube Premium / Canva Pro). Could you please share the pricing and order steps? 🙏",
        "dl-bgl":        "Hello Sipa Store Admin, I'd like to buy or sell Growtopia DL or BGL. Could you share the latest rates and stock availability? 🎮",
        "convert-pulsa": "Hello Sipa Store Admin, I'd like to convert pulsa/airtime. Could you share the current rate and terms? 📱",
        "convert-crypto":"Hello Sipa Store Admin, I'd like to convert PayPal / Crypto to IDR. What's today's exchange rate? 💰",
        midman:          "Hello Sipa Store Admin, I need a Middleman / Escrow service. Can you assist me? 🛡️",
        qris:            "Hello Sipa Store Admin, I'd like to make a payment via QRIS scan. Could you walk me through the process? 🔳",
      }
    };

    const langMap = messages[lang] || messages["id"];

    // Alias map: maps services.js IDs → message keys
    const aliasMap = {
      "app-premium":          "premium",
      "convert-crypto-paypal":"convert-crypto",
      "midman-rekber":        "midman",
      "scan-qris":            "qris",
    };
    const key = aliasMap[service] || service;
    const msg = langMap[key] || langMap["general"];
    return `https://wa.me/6281377136411?text=${encodeURIComponent(msg)}`;
  }
};
