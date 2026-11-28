import { useRef, useState } from "react";
import { ArrowUpRight, Monitor, Smartphone, Download } from "lucide-react";
const colors = [
  { name: "Sipa Coral", hex: "#ff665b" },
  { name: "Cherry Red", hex: "#f56770" },
  { name: "Warm Orange", hex: "#f49a62" },
];
export default function DesignReview() {
  const standalone = Boolean(window.__SIPA_PREVIEW_HTML__);
  const websiteUrl = standalone ? "./sipa-preview.html" : "/";
  const [device, setDevice] = useState("desktop");
  const [color, setColor] = useState(colors[0].hex);
  const [status, setStatus] = useState("");
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem("sipa_design_notes") || "";
    } catch {
      return "";
    }
  });
  const frame = useRef(null);
  const applyColor = (hex) => {
    setColor(hex);
    frame.current?.contentDocument?.documentElement.style.setProperty(
      "--accent",
      hex,
    );
  };
  const download = () => {
    try {
      try {
        localStorage.setItem("sipa_design_notes", note);
      } catch {
        /* Downloads still work without browser storage. */
      }
      const text =
        "SIPA STORE / REVIEW DESAIN\n\nTampilan: " +
        device +
        "\nWarna aksen: " +
        color +
        "\n\nCatatan revisi:\n" +
        note;
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sipa-catatan-revisi.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("Catatan tersimpan di browser dan file berhasil dibuat.");
    } catch {
      setStatus(
        "Catatan belum tersimpan. Salin catatan sebelum menutup halaman.",
      );
    }
  };
  return (
    <div className="design-workspace">
      <header className="design-toolbar">
        <div>
          <h1>Sipa Store / Design review</h1>
          <p>Konsep 01 · Dark Play · Prototype interaktif</p>
        </div>
        <a href={websiteUrl} target="_blank" rel="noreferrer">
          Buka website
          <ArrowUpRight size={16} />
        </a>
      </header>
      <div className="design-layout">
        <aside className="design-sidebar">
          <div>
            <h2>Ukuran layar</h2>
            <div className="design-device-buttons">
              <button
                aria-pressed={device === "desktop"}
                onClick={() => setDevice("desktop")}
              >
                <Monitor size={17} /> Desktop
              </button>
              <button
                aria-pressed={device === "mobile"}
                onClick={() => setDevice("mobile")}
              >
                <Smartphone size={17} /> Mobile
              </button>
            </div>
            <h2>Arah desain</h2>
            <p>
              Nuansa gelap dan aksi beli/jual terinspirasi VTR. Coral hangat,
              ilustrasi pixel, katalog visual, dan bahasa yang bersahabat
              menjadi ciri khas Sipa.
            </p>
            <p>Logo dan arsip testimoni menggunakan aset proyek asli.</p>
          </div>
          <div>
            <h2>Coba warna aksen</h2>
            <div className="design-colors">
              {colors.map((c) => (
                <button
                  key={c.hex}
                  aria-pressed={color === c.hex}
                  onClick={() => applyColor(c.hex)}
                >
                  <span className="color-dot" style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
            <h2>Tipografi & bentuk</h2>
            <p>
              Plus Jakarta Sans
              <br />
              Judul 800 · Teks 400–600
              <br />
              Charcoal / Off-white / Coral
              <br />
              Sudut 8 px · Ilustrasi pixel
            </p>
            <p>
              Perubahan warna di sini hanya untuk preview. Catatan revisi
              menyertakan warna pilihanmu.
            </p>
          </div>
          <div className="design-feedback">
            <h2>Catatan revisimu</h2>
            <label htmlFor="revision-note">
              <p>Catat bagian, perubahan, dan preferensi kamu.</p>
            </label>
            <textarea
              id="revision-note"
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setStatus("");
              }}
              placeholder="Contoh: Hero — judul lebih singkat. Layanan — Growtopia ditampilkan paling atas."
            />
            <button className="design-save" onClick={download}>
              <Download size={15} /> Simpan catatan revisi
            </button>
            <div role="status" className="design-note-status">
              {status}
            </div>
            <p>
              Preview lokal untuk ditinjau dan direvisi. Belum dipublikasikan.
            </p>
          </div>
        </aside>
        <main className="design-canvas">
          <div className="design-canvas-label">
            <span>
              {device === "desktop"
                ? "Desktop · responsive"
                : "Mobile · 390 px"}
            </span>
            <span>Scroll di dalam preview</span>
          </div>
          <div className="design-tokens">
            <span style={{ background: color, color: "#20120f" }}>{color}</span>
            <span>#101114</span>
            <span>#f4f1ec</span>
          </div>
          <div
            className="design-frame"
            style={{
              width: device === "mobile" ? 390 : "100%",
              minWidth: device === "mobile" ? 390 : 680,
              maxWidth: 1440,
            }}
          >
            <iframe
              ref={frame}
              title="Preview desain Sipa Store"
              src={standalone ? undefined : "/"}
              srcDoc={standalone ? window.__SIPA_PREVIEW_HTML__ : undefined}
              onLoad={() => applyColor(color)}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
