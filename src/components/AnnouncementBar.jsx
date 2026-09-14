import React, { useRef } from 'react';
import { MessageSquare, Instagram, Radio } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';

export default function AnnouncementBar() {
  const { lang } = useLanguage();

  const items = lang === 'id'
    ? [
        '⚡ Official Sipa Store — Transaksi Aman & Terpercaya 24/7',
        '📲 WhatsApp Admin: +62 813-7713-6411',
        '📸 Instagram: @sipastore.gt',
        '🛡️ Garansi 100% Anti-Banned · Proses Kilat 1-3 Menit',
        '💎 Jual Beli DL & BGL Growtopia · Harga Terbaik!',
        '🎵 Spotify · Netflix · YouTube Premium · Canva Pro — Murah Bergaransi',
        '🔁 Convert Pulsa & PayPal/Crypto Rate Tertinggi',
        '📢 Ikuti Saluran WhatsApp Sipa Store untuk Info Terbaru!',
      ]
    : [
        '⚡ Official Sipa Store — Safe & Trusted Transactions 24/7',
        '📲 WhatsApp Admin: +62 813-7713-6411',
        '📸 Instagram: @sipastore.gt',
        '🛡️ 100% Safe Guarantee · 1-3 Mins Instant Process',
        '💎 Buy & Sell Growtopia DL & BGL · Best Rates!',
        '🎵 Spotify · Netflix · YouTube Premium · Canva Pro — Affordable & Warrantied',
        '🔁 Pulsa & PayPal/Crypto Convert — Highest Rates',
        '📢 Follow Sipa Store WhatsApp Channel for Latest Updates!',
      ];

  const allItems = [...items, ...items];

  return (
    <div
      id="announcement-bar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        background: 'linear-gradient(90deg, #150003 0%, #280010 50%, #150003 100%)',
        borderBottom: '1px solid rgba(255,77,94,0.3)',
        overflow: 'hidden',
        height: '34px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="ann-socials">
        <a href={siteConfig.getWaLink(lang, 'general')} target="_blank" rel="noopener noreferrer" title="WhatsApp Admin" className="ann-link ann-wa">
          <MessageSquare size={12} /><span>WA Admin</span>
        </a>
        <span className="ann-sep">|</span>
        <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" title="Instagram" className="ann-link ann-ig">
          <Instagram size={12} /><span>@sipastore.gt</span>
        </a>
        <span className="ann-sep">|</span>
        <a href="https://whatsapp.com/channel/0029VazgpNuE50UbUEFeqf2y" target="_blank" rel="noopener noreferrer" title="WA Channel" className="ann-link ann-ch">
          <Radio size={12} /><span>WA Channel</span>
        </a>
      </div>

      <div className="ann-marquee-wrap">
        <div className="ann-track">
          {allItems.map((item, i) => (
            <span key={i} className="ann-item">
              {item}<span className="ann-dot" />
            </span>
          ))}
        </div>
      </div>

      <div className="ann-live">
        <span className="ann-live-dot" />LIVE
      </div>

      <style>{`
        .ann-socials{display:none;align-items:center;gap:8px;padding:0 12px;flex-shrink:0;border-right:1px solid rgba(255,77,94,0.25);height:100%}
        @media(min-width:768px){.ann-socials{display:flex}}
        .ann-link{display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:700;text-decoration:none;letter-spacing:.04em;transition:opacity .2s}
        .ann-link:hover{opacity:.75}
        .ann-wa{color:#4ade80}.ann-ig{color:#f9a8d4}.ann-ch{color:#6ee7b7}
        .ann-sep{color:rgba(255,77,94,0.4);font-size:10px}
        .ann-marquee-wrap{flex:1;overflow:hidden;-webkit-mask-image:linear-gradient(to right,transparent 0%,black 4%,black 96%,transparent 100%);mask-image:linear-gradient(to right,transparent 0%,black 4%,black 96%,transparent 100%);height:100%;display:flex;align-items:center}
        @keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .ann-track{display:inline-flex;align-items:center;white-space:nowrap;animation:marquee 42s linear infinite;will-change:transform}
        .ann-track:hover{animation-play-state:paused}
        .ann-item{display:inline-flex;align-items:center;font-size:11.5px;font-weight:600;color:#e2e8f0;letter-spacing:.025em;padding:0 28px}
        .ann-dot{display:inline-block;width:4px;height:4px;border-radius:50%;background:#ff4d5e;margin-left:28px;flex-shrink:0}
        .ann-live{display:flex;align-items:center;gap:5px;padding:0 12px;flex-shrink:0;border-left:1px solid rgba(255,77,94,0.25);color:#ff6b78;font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;height:100%}
        @keyframes livePulse{0%,100%{opacity:1;transform:scale(1);box-shadow:0 0 4px #22c55e}50%{opacity:.6;transform:scale(1.3);box-shadow:0 0 10px #22c55e}}
        .ann-live-dot{width:6px;height:6px;border-radius:50%;background:#22c55e;display:inline-block;animation:livePulse 1.5s infinite ease-in-out}
      `}</style>
    </div>
  );
}
