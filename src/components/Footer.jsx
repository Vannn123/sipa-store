import React from 'react';
import logo from '../assets/images/logo.png';
import { ShieldCheck, MessageSquare, Instagram, Radio } from 'lucide-react';
import { siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-[#07070b] border-t border-white/10 text-gray-400 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Brand Info & Social Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Sipa Store Logo" className="w-10 h-10 rounded-full border border-white/20" />
              <span className="font-extrabold text-2xl tracking-wider text-white">
                SIPA<span className="text-[#ff4d5e]">STORE</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 font-bold tracking-wide uppercase">
              {t('footerTagline')}
            </p>

            <p className="text-xs text-gray-400 leading-relaxed">
              {t('footerDesc')}
            </p>
          </div>

          {/* Social Badges: WhatsApp, Instagram & WhatsApp Channel */}
          <div className="flex flex-col gap-3">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest">
              {lang === 'id' ? 'Hubungi Kami' : 'Contact Us'}
            </p>
            <div className="flex items-center gap-3">
              {/* WhatsApp Admin */}
              <a
                href={siteConfig.getWaLink(lang, 'general')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#12121a] border border-white/10 text-gray-300 hover:text-white hover:border-[#4ade80] hover:bg-[#4ade80]/10 transition-all shadow-md text-xs font-semibold"
                aria-label="WhatsApp Admin"
              >
                <MessageSquare className="w-4 h-4 text-[#4ade80]" />
                <span>WhatsApp</span>
              </a>

              {/* Instagram */}
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#12121a] border border-white/10 text-gray-300 hover:text-white hover:border-[#f9a8d4] hover:bg-[#f9a8d4]/10 transition-all shadow-md text-xs font-semibold"
                aria-label="Instagram Sipa Store"
              >
                <Instagram className="w-4 h-4 text-[#f9a8d4]" />
                <span>Instagram</span>
              </a>

              {/* WhatsApp Channel */}
              <a
                href={siteConfig.whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#12121a] border border-white/10 text-gray-300 hover:text-white hover:border-[#34d399] hover:bg-[#34d399]/10 transition-all shadow-md text-xs font-semibold"
                aria-label="Saluran WhatsApp Sipa Store"
              >
                <Radio className="w-4 h-4 text-[#34d399]" />
                <span>{lang === 'id' ? 'WA Channel' : 'WA Channel'}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Area */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>{t('copyright')}</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-400 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> {t('sslSecured')}
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
