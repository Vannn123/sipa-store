// Konfigurasi Kontak & Sosial Media Sipa Store
export const siteConfig = {
  whatsappNumber: "6281377136411",
  premiumWhatsappNumber: "6283171039685",
  instagramUrl: "https://www.instagram.com/sipastore.gt?igsi=cDl5aTluYmtlaHJj",
  whatsappChannel: "https://whatsapp.com/channel/0029VazgpNuE50UbUEFeqf2y",

  getWaLink: (lang = "id", service = "general") => {
    const messages = {
      id: {
        general: "Halo Admin Sipa Store, saya ingin bertanya seputar transaksi.",
        "buy-dl":
          "Halo Admin Sipa Store, saya ingin BELI Diamond Lock (DL). Boleh info stok, harga, dan cara kirimnya?",
        "sell-dl":
          "Halo Admin Sipa Store, saya ingin JUAL Diamond Lock (DL). Boleh info rate beli dan prosedurnya?",
        "buy-bgl":
          "Halo Admin Sipa Store, saya ingin BELI Blue Gem Lock (BGL). Boleh info stok, harga, dan cara kirimnya?",
        "sell-bgl":
          "Halo Admin Sipa Store, saya ingin JUAL Blue Gem Lock (BGL). Boleh info rate beli dan prosedurnya?",
        premium:
          "Halo Admin Sipa Store, saya ingin tanya paket, harga, dan stok Akun Premium.",
        "dl-bgl":
          "Halo Admin Sipa Store, saya ingin jual/beli DL atau BGL Growtopia. Boleh info stok dan harga terbaru?",
      },
      en: {
        general: "Hello Sipa Store Admin, I have a question about making a transaction.",
        "buy-dl":
          "Hello Sipa Store Admin, I would like to BUY Diamond Lock (DL). Could you share current stock, price, and delivery steps?",
        "sell-dl":
          "Hello Sipa Store Admin, I would like to SELL Diamond Lock (DL). Could you share your buying rate and procedure?",
        "buy-bgl":
          "Hello Sipa Store Admin, I would like to BUY Blue Gem Lock (BGL). Could you share current stock, price, and delivery steps?",
        "sell-bgl":
          "Hello Sipa Store Admin, I would like to SELL Blue Gem Lock (BGL). Could you share your buying rate and procedure?",
        premium:
          "Hello Sipa Store Admin, I'd like to ask about Premium App plans, pricing, and stock.",
        "dl-bgl":
          "Hello Sipa Store Admin, I'd like to buy or sell Growtopia DL or BGL. Could you share current stock and rates?",
      },
    };

    const langMap = messages[lang] || messages.id;
    const msg = langMap[service] || langMap.general;
    const targetNumber =
      service === "premium"
        ? siteConfig.premiumWhatsappNumber
        : siteConfig.whatsappNumber;
    return `https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`;
  },

  getPremiumWaLink: (lang = "id", productName = "", selectedPlan = "") => {
    const isEn = lang === "en";
    let msg;
    if (selectedPlan) {
      msg = isEn
        ? `Hello Sipa Store Admin, I'd like to ask about ${productName} (${selectedPlan}). Is stock currently available?`
        : `Halo Admin Sipa Store, saya ingin tanya paket ${productName} (${selectedPlan}). Apakah stok tersedia?`;
    } else {
      msg = isEn
        ? `Hello Sipa Store Admin, I'd like to ask about plans, pricing, and stock for ${productName}.`
        : `Halo Admin Sipa Store, saya ingin tanya paket, harga, dan stok untuk ${productName}.`;
    }
    return `https://wa.me/${siteConfig.premiumWhatsappNumber}?text=${encodeURIComponent(msg)}`;
  },
};
