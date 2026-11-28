import { ArrowUpRight, Radio } from "lucide-react";
import { siteConfig } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
export default function AnnouncementBar() {
  const { lang } = useLanguage();
  return (
    <div className="announcement">
      <div className="container announcement-inner">
        <span>
          <Radio size={14} aria-hidden="true" />{" "}
          {lang === "id"
            ? "Teman main. Partner digital."
            : "Your gaming & digital partner."}
        </span>
        <a href={siteConfig.whatsappChannel} target="_blank" rel="noreferrer">
          {lang === "id"
            ? "Info & update di saluran Sipa"
            : "Updates on the Sipa channel"}{" "}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
