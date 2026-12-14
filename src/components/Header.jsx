import { Globe, Moon, QrCode, ShieldCheck, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { getTranslation } from "../utils/translations";

export default function Header() {
  const { isDark, language, toggleTheme, toggleLanguage } = useTheme();
  const t = (key) => getTranslation(language, key);

  return (
    <header className="studio-header">
      <div className="studio-header__inner">
        <div className="studio-brand">
          <div className="studio-brand__mark" aria-hidden="true">
            <QrCode size={20} strokeWidth={2} />
          </div>
          <div className="studio-brand__copy">
            <div className="studio-brand__title-row">
              <h1 className="studio-brand__name">{t("brand.name")}</h1>
              <span className="studio-badge">{t("brand.badge")}</span>
            </div>
            <p className="studio-brand__tagline">{t("brand.tagline")}</p>
          </div>
        </div>

        <div className="studio-header__actions">
          <div className="studio-pill" aria-label={t("header.localOnly")}>
            <ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>{t("header.localOnly")}</span>
          </div>

          <button
            type="button"
            className="icon-btn icon-btn--labeled"
            onClick={toggleLanguage}
            aria-label={t("header.switchLanguage")}
            title={t("header.switchLanguage")}
          >
            <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
            <span className="mono-label">{language.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? t("header.switchToLight") : t("header.switchToDark")}
            title={isDark ? t("header.switchToLight") : t("header.switchToDark")}
          >
            {isDark ? (
              <Sun size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
