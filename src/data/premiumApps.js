import netflixLogo from "../assets/brands/netflix.jpg";
import spotifyLogo from "../assets/brands/spotify.jpg";
import youtubeLogo from "../assets/brands/youtube.jpg";
import vidioLogo from "../assets/brands/vidio.jpg";
import geminiLogo from "../assets/brands/gemini.jpg";
import wetvLogo from "../assets/brands/wetv.jpg";
import disneyLogo from "../assets/brands/disney.jpg";
import viuLogo from "../assets/brands/viu.jpg";
import loklokLogo from "../assets/brands/loklok.svg";
import hbomaxLogo from "../assets/brands/hbomax.jpg";
import iqiyiLogo from "../assets/brands/iqiyi.jpg";
import primevideoLogo from "../assets/brands/primevideo.jpg";
import winkLogo from "../assets/brands/wink.jpg";
import bstationLogo from "../assets/brands/bstation.jpg";
import applemusicLogo from "../assets/brands/applemusic.svg";
import getcontactLogo from "../assets/brands/getcontact.jpg";
import dramaboxLogo from "../assets/brands/dramabox.jpg";
import zoomLogo from "../assets/brands/zoom.jpg";

// 18 Produk Akun Premium Sipa Store (5 produk pertama = unggulan/terpopuler)
export const premiumAppsData = [
  {
    id: "netflix",
    featured: true,
    name: "Netflix Premium",
    categoryId: "Film & serial 4K",
    categoryEn: "4K Movies & series",
    startingPrice: "Rp 30.000",
    accent: "#E50914",
    stageBg: "radial-gradient(circle at 50% 45%, #3B131A 0%, #1C0B0F 72%, #11070A 100%)",
    logo: netflixLogo,
    groups: [
      {
        titleId: "Sharing 1P1U",
        titleEn: "Sharing 1P1U",
        plans: [
          { labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 40.000" },
          { labelId: "2 Bulan", labelEn: "2 Months", price: "Rp 70.000" },
          { labelId: "3 Bulan", labelEn: "3 Months", price: "Rp 100.000" },
        ],
      },
      {
        titleId: "Sharing 1P2U",
        titleEn: "Sharing 1P2U",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 30.000" }],
      },
      {
        titleId: "Semi Private",
        titleEn: "Semi Private",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 50.000" }],
      },
    ],
    notesId: [
      "Ultra HD 4K",
      "Periode akun 1 bulan antara 27 – 30 hari sudah termasuk 1 bulan",
    ],
    notesEn: [
      "Ultra HD 4K streaming quality",
      "1-month account period covers 27–30 days",
    ],
  },
  {
    id: "spotify",
    featured: true,
    name: "Spotify Premium",
    categoryId: "Musik & podcast",
    categoryEn: "Music & podcasts",
    startingPrice: "Rp 25.000",
    accent: "#1ED760",
    stageBg: "radial-gradient(circle at 50% 45%, #163C2B 0%, #0D1E19 72%, #091310 100%)",
    logo: spotifyLogo,
    groups: [
      {
        titleId: "Indplan",
        titleEn: "Individual Plan (Indplan)",
        plans: [
          { labelId: "1 Bulan", labelEn: "1 Month", badgeId: "Full Garansi", badgeEn: "Full Warranty", price: "Rp 25.000" },
          { labelId: "3 Bulan", labelEn: "3 Months", badgeId: "No Garansi", badgeEn: "No Warranty", price: "Rp 30.000" },
          { labelId: "3 Bulan", labelEn: "3 Months", badgeId: "Garansi 1 Bulan", badgeEn: "1 Month Warranty", price: "Rp 40.000" },
        ],
      },
      {
        titleId: "Famplan",
        titleEn: "Family Plan (Famplan)",
        plans: [
          { labelId: "1 Bulan", labelEn: "1 Month", badgeId: "Full Garansi", badgeEn: "Full Warranty", price: "Rp 30.000" },
          { labelId: "2 Bulan", labelEn: "2 Months", badgeId: "Full Garansi", badgeEn: "Full Warranty", price: "Rp 45.000" },
        ],
      },
    ],
    notesId: ["Akun dari seller", "Stok terbatas"],
    notesEn: ["Account provided by seller", "Limited stock"],
  },
  {
    id: "youtube",
    featured: true,
    name: "YouTube Premium",
    categoryId: "Video & musik",
    categoryEn: "Ad-free video & music",
    startingPrice: "Rp 10.000",
    accent: "#FF1E2D",
    stageBg: "radial-gradient(circle at 50% 45%, #3D141C 0%, #1F0B10 72%, #13070A 100%)",
    logo: youtubeLogo,
    groups: [
      {
        titleId: "Invite",
        titleEn: "Invite",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 10.000" }],
      },
      {
        titleId: "Jasa Payment YouTube 1 Bulan",
        titleEn: "YouTube 1-Month Payment Service",
        plans: [
          { labelId: "Head (1 Bulan)", labelEn: "Head (1 Month)", badgeId: "Wajib akun baru", badgeEn: "New account required", price: "Rp 20.000" },
          { labelId: "Individu (1 Bulan)", labelEn: "Individual (1 Month)", badgeId: "Wajib akun baru", badgeEn: "New account required", price: "Rp 25.000" },
          { labelId: "Request Email", labelEn: "Request Email", badgeId: "Tambahan", badgeEn: "Add-on", price: "+Rp 5.000" },
        ],
      },
    ],
    notesId: [
      "Wajib akun baru (email dari kamu), atau request email +Rp 5.000",
      "Full garansi",
      "Tanyakan stok terlebih dahulu",
    ],
    notesEn: [
      "Requires a new account (your email), or request email +Rp 5.000",
      "Full warranty",
      "Ask admin for stock availability first",
    ],
  },
  {
    id: "vidio",
    featured: true,
    name: "Vidio Premium",
    categoryId: "Olahraga, film & serial",
    categoryEn: "Sports, movies & series",
    startingPrice: "Rp 37.000",
    accent: "#FF2A55",
    stageBg: "radial-gradient(circle at 50% 45%, #421222 0%, #200B13 72%, #13070B 100%)",
    logo: vidioLogo,
    groups: [
      {
        titleId: "Private (Support All Device)",
        titleEn: "Private (Support All Devices)",
        plans: [
          { labelId: "Platinum Private · 1 Bulan", labelEn: "Platinum Private · 1 Month", badgeId: "All Device", badgeEn: "All Devices", price: "Rp 37.000" },
          { labelId: "Olympic Platinum Private · 1 Bulan", labelEn: "Olympic Platinum Private · 1 Month", badgeId: "All Device", badgeEn: "All Devices", price: "Rp 60.000" },
          { labelId: "Diamond Private · 1 Bulan", labelEn: "Diamond Private · 1 Month", badgeId: "All Device", badgeEn: "All Devices", price: "Rp 120.000" },
        ],
      },
    ],
    notesId: ["Semua paket Private & Support All Device"],
    notesEn: ["All plans are Private & Support All Devices"],
  },
  {
    id: "gemini",
    featured: true,
    name: "Gemini AI",
    categoryId: "AI & Google Storage",
    categoryEn: "AI & Google Storage",
    startingPrice: "Rp 30.000",
    accent: "#4285F4",
    stageBg: "radial-gradient(circle at 50% 45%, #162B4D 0%, #0E182B 72%, #090F1B 100%)",
    logo: geminiLogo,
    groups: [
      {
        titleId: "Invite",
        titleEn: "Invite",
        plans: [
          { labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 30.000" },
          { labelId: "1 Tahun", labelEn: "1 Year", price: "Rp 200.000" },
        ],
      },
    ],
    notesId: [
      "Include penyimpanan Google 2–5 TB",
      "Via invite bisa menggunakan email pribadi",
      "Tanyakan stok terlebih dahulu",
    ],
    notesEn: [
      "Includes 2–5 TB Google cloud storage",
      "Via invite using your personal email",
      "Ask admin for stock availability first",
    ],
  },
  {
    id: "wetv",
    featured: false,
    name: "WeTV",
    categoryId: "Drama Asia & lokal",
    categoryEn: "Asian & local dramas",
    startingPrice: "Rp 20.000",
    accent: "#2DD4BF",
    stageBg: "radial-gradient(circle at 50% 45%, #123338 0%, #0C1C22 72%, #081216 100%)",
    logo: wetvLogo,
    groups: [
      {
        titleId: "Paket 1 Bulan",
        titleEn: "1-Month Plans",
        plans: [
          { labelId: "Sharing 5U · 1 Bulan", labelEn: "Sharing 5U · 1 Month", price: "Rp 20.000" },
          { labelId: "Sharing 2U · 1 Bulan", labelEn: "Sharing 2U · 1 Month", price: "Rp 30.000" },
          { labelId: "Private · 1 Bulan", labelEn: "Private · 1 Month", price: "Rp 40.000" },
        ],
      },
    ],
    notesId: [
      "Full garansi",
      "Akun dari seller",
      "Login biasa (bukan Google)",
    ],
    notesEn: [
      "Full warranty",
      "Account provided by seller",
      "Standard login (not Google login)",
    ],
  },
  {
    id: "disney",
    featured: false,
    name: "Disney+",
    categoryId: "Film & serial Disney",
    categoryEn: "Disney movies & series",
    startingPrice: "Rp 30.000",
    accent: "#00B4D8",
    stageBg: "radial-gradient(circle at 50% 45%, #0F3545 0%, #0A1D29 72%, #07121A 100%)",
    logo: disneyLogo,
    groups: [
      {
        titleId: "Sharing",
        titleEn: "Sharing",
        plans: [
          { labelId: "1 Bulan 5U", labelEn: "1 Month 5U", badgeId: "Only 1 Device", badgeEn: "1 Device Only", price: "Rp 30.000" },
          { labelId: "1 Bulan 2U", labelEn: "1 Month 2U", badgeId: "Only 1 Device", badgeEn: "1 Device Only", price: "Rp 40.000" },
        ],
      },
      {
        titleId: "Private",
        titleEn: "Private",
        plans: [
          { labelId: "Private · 1 Bulan", labelEn: "Private · 1 Month", badgeId: "Banyak Device", badgeEn: "Multi-Device", price: "Rp 65.000" },
        ],
      },
    ],
    notesId: [
      "Sharing akun dari admin, login hanya 1 device",
      "Private akun customer, bisa login banyak device",
    ],
    notesEn: [
      "Sharing uses admin account (1 device login only)",
      "Private uses customer account (multi-device login supported)",
    ],
  },
  {
    id: "viu",
    featured: false,
    name: "Viu Premium",
    categoryId: "Drama Korea & Asia",
    categoryEn: "K-Drama & Asian shows",
    startingPrice: "Rp 15.000",
    accent: "#F5B400",
    stageBg: "radial-gradient(circle at 50% 45%, #40300D 0%, #1F1709 72%, #130E06 100%)",
    logo: viuLogo,
    groups: [
      {
        titleId: "Private",
        titleEn: "Private",
        plans: [{ labelId: "Viu Premium · 1 Bulan", labelEn: "Viu Premium · 1 Month", price: "Rp 15.000" }],
      },
    ],
    notesId: ["Akun Private"],
    notesEn: ["Private account"],
  },
  {
    id: "loklok",
    featured: false,
    name: "Loklok",
    categoryId: "Drama, film & anime",
    categoryEn: "Dramas, movies & anime",
    startingPrice: "Rp 35.000",
    accent: "#22E6C5",
    stageBg: "radial-gradient(circle at 50% 45%, #11353D 0%, #0B1B24 72%, #071118 100%)",
    logo: loklokLogo,
    groups: [
      {
        titleId: "Paket 30 Hari",
        titleEn: "30-Day Plans",
        plans: [
          { labelId: "Basic · 30 Hari", labelEn: "Basic · 30 Days", badgeId: "Tidak bisa di TV", badgeEn: "No TV support", price: "Rp 35.000" },
          { labelId: "Standard · 30 Hari", labelEn: "Standard · 30 Days", badgeId: "Bisa di TV", badgeEn: "TV supported", price: "Rp 40.000" },
        ],
      },
    ],
    notesId: [
      "Basic tidak bisa digunakan di TV",
      "Standard mendukung pemutaran di TV",
    ],
    notesEn: [
      "Basic plan is not supported on TV",
      "Standard plan supports TV playback",
    ],
  },
  {
    id: "hbomax",
    featured: false,
    name: "HBO Max",
    categoryId: "Serial & film HBO",
    categoryEn: "HBO series & blockbusters",
    startingPrice: "Rp 30.000",
    accent: "#9CA3AF",
    stageBg: "radial-gradient(circle at 50% 45%, #2B2B36 0%, #16151C 72%, #0D0C12 100%)",
    logo: hbomaxLogo,
    groups: [
      {
        titleId: "Sharing 1P1U",
        titleEn: "Sharing 1P1U",
        plans: [
          { labelId: "Plan Standard · 1 Bulan", labelEn: "Standard Plan · 1 Month", price: "Rp 30.000" },
          { labelId: "Plan Premium · 1 Bulan", labelEn: "Premium Plan · 1 Month", price: "Rp 35.000" },
        ],
      },
    ],
    notesId: [
      "Full garansi selama durasi pembelian",
      "Akun dari admin",
      "Wajib mengirim form dan screenshot (SS) login",
    ],
    notesEn: [
      "Full warranty for the entire subscription period",
      "Account provided by admin",
      "Must submit order form and login screenshot",
    ],
  },
  {
    id: "iqiyi",
    featured: false,
    name: "iQIYI",
    categoryId: "Drama & anime Asia",
    categoryEn: "Asian dramas & anime",
    startingPrice: "Rp 20.000",
    accent: "#00CC4C",
    stageBg: "radial-gradient(circle at 50% 45%, #0F3B20 0%, #0A1E13 72%, #07130C 100%)",
    logo: iqiyiLogo,
    groups: [
      {
        titleId: "Paket 1 Bulan",
        titleEn: "1-Month Plans",
        plans: [
          { labelId: "Sharing · 1 Bulan", labelEn: "Sharing · 1 Month", price: "Rp 20.000" },
          { labelId: "Private Plan Standard · 1 Bulan", labelEn: "Private Standard Plan · 1 Month", price: "Rp 35.000" },
        ],
      },
    ],
    notesId: ["Konfirmasi ketersediaan stok lewat admin sebelum pembayaran"],
    notesEn: ["Confirm stock availability with admin before payment"],
  },
  {
    id: "primevideo",
    featured: false,
    name: "Amazon Prime Video",
    categoryId: "Film & serial eksklusif",
    categoryEn: "Exclusive movies & series",
    startingPrice: "Rp 25.000",
    accent: "#00A8E1",
    stageBg: "radial-gradient(circle at 50% 45%, #0E3354 0%, #0A1B2E 72%, #07101C 100%)",
    logo: primevideoLogo,
    groups: [
      {
        titleId: "Paket 1 Bulan",
        titleEn: "1-Month Plans",
        plans: [
          { labelId: "Sharing · 1 Bulan", labelEn: "Sharing · 1 Month", price: "Rp 25.000" },
          { labelId: "Private · 1 Bulan", labelEn: "Private · 1 Month", price: "Rp 35.000" },
        ],
      },
    ],
    notesId: [
      "Full garansi",
      "Support all device",
      "Tanyakan stok terlebih dahulu",
    ],
    notesEn: [
      "Full warranty",
      "Supports all devices",
      "Ask admin for stock availability first",
    ],
  },
  {
    id: "wink",
    featured: false,
    name: "Wink Video Editor",
    categoryId: "Edit & kualitas video AI",
    categoryEn: "AI video editor & enhancer",
    startingPrice: "Rp 12.000",
    accent: "#E2E8F0",
    stageBg: "radial-gradient(circle at 50% 45%, #27272F 0%, #14141A 72%, #0B0B0F 100%)",
    logo: winkLogo,
    groups: [
      {
        titleId: "Paket Mingguan",
        titleEn: "Weekly Plan",
        plans: [{ labelId: "7 Hari", labelEn: "7 Days", price: "Rp 12.000" }],
      },
    ],
    notesId: ["Akun dari admin", "Full garansi"],
    notesEn: ["Account provided by admin", "Full warranty"],
  },
  {
    id: "bstation",
    featured: false,
    name: "Bstation Premium",
    categoryId: "Streaming anime HD",
    categoryEn: "HD Anime streaming",
    startingPrice: "Rp 20.000",
    accent: "#00A1D6",
    stageBg: "radial-gradient(circle at 50% 45%, #0D354D 0%, #0A1C2C 72%, #07111B 100%)",
    logo: bstationLogo,
    groups: [
      {
        titleId: "Sharing",
        titleEn: "Sharing",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 20.000" }],
      },
    ],
    notesId: [
      "Full garansi",
      "Support all device",
      "Tanyakan stok terlebih dahulu",
    ],
    notesEn: [
      "Full warranty",
      "Supports all devices",
      "Ask admin for stock availability first",
    ],
  },
  {
    id: "applemusic",
    featured: false,
    name: "Apple Music Premium",
    categoryId: "Musik lossless & audio",
    categoryEn: "Lossless music streaming",
    startingPrice: "Rp 20.000",
    accent: "#FA233B",
    stageBg: "radial-gradient(circle at 50% 45%, #441320 0%, #220B12 72%, #14070B 100%)",
    logo: applemusicLogo,
    groups: [
      {
        titleId: "Family Head",
        titleEn: "Family Head",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", price: "Rp 20.000" }],
      },
    ],
    notesId: ["Full garansi", "Tanyakan stok terlebih dahulu"],
    notesEn: ["Full warranty", "Ask admin for stock availability first"],
  },
  {
    id: "getcontact",
    featured: false,
    name: "GetContact Premium",
    categoryId: "Cek tag & caller ID",
    categoryEn: "Caller ID & tag lookup",
    startingPrice: "Rp 30.000",
    accent: "#2563EB",
    stageBg: "radial-gradient(circle at 50% 45%, #122E59 0%, #0B1932 72%, #071020 100%)",
    logo: getcontactLogo,
    groups: [
      {
        titleId: "Premium",
        titleEn: "Premium",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", badgeId: "20 Hari = 1 Bulan", badgeEn: "20 Days = 1 Month", price: "Rp 30.000" }],
      },
    ],
    notesId: [
      "Proses menggunakan nomor WhatsApp",
      "Garansi backfree",
      "20 hari terhitung 1 bulan",
      "Bisa perpanjang nomor yang sama",
      "Customer wajib standby, gagal login 3x dana hangus",
    ],
    notesEn: [
      "Processed using your WhatsApp number",
      "Backfree guarantee",
      "20 days counts as 1 month",
      "Renewable on the same phone number",
      "Customer must stay on standby; 3 failed logins forfeit funds",
    ],
  },
  {
    id: "dramabox",
    featured: false,
    name: "DramaBox",
    categoryId: "Drama pendek viral",
    categoryEn: "Short drama streaming",
    startingPrice: "Rp 35.000",
    accent: "#FF2E63",
    stageBg: "radial-gradient(circle at 50% 45%, #451324 0%, #220B14 72%, #14070C 100%)",
    logo: dramaboxLogo,
    groups: [
      {
        titleId: "Sharing",
        titleEn: "Sharing",
        plans: [{ labelId: "1 Bulan", labelEn: "1 Month", badgeId: "Max 1 Device", badgeEn: "Max 1 Device", price: "Rp 35.000" }],
      },
    ],
    notesId: [
      "Full garansi",
      "Akun dari seller",
      "Max login 1 device",
    ],
    notesEn: [
      "Full warranty",
      "Account provided by seller",
      "Max 1 device login",
    ],
  },
  {
    id: "zoom",
    featured: false,
    name: "Zoom",
    categoryId: "Meeting online Pro",
    categoryEn: "Online meetings Pro",
    startingPrice: "Rp 35.000",
    accent: "#2D8CFF",
    stageBg: "radial-gradient(circle at 50% 45%, #11325C 0%, #0A1B33 72%, #071020 100%)",
    logo: zoomLogo,
    groups: [
      {
        titleId: "Pro Meeting",
        titleEn: "Pro Meeting",
        plans: [{ labelId: "14 Hari", labelEn: "14 Days", badgeId: "Max 100 Peserta", badgeEn: "Max 100 Participants", price: "Rp 35.000" }],
      },
    ],
    notesId: [
      "Maksimal 100 peserta",
      "Akun dari admin",
      "Full garansi",
    ],
    notesEn: [
      "Up to 100 participants",
      "Account provided by admin",
      "Full warranty",
    ],
  },
];
