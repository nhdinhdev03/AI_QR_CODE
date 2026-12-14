import {
  Ban,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Link2,
  RefreshCw,
  Shuffle,
  Trash2,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import { MEME_COLLECTION } from "../assets/memeCollection";
import { getTranslation } from "../utils/translations";

const SOURCE_TABS = [
  { id: "none", Icon: Ban },
  { id: "gallery", Icon: ImageIcon },
  { id: "upload", Icon: Upload },
  { id: "url", Icon: Link2 },
];

const INITIAL_VISIBLE = 12;

/* eslint-disable react/prop-types */
export default function LogoStudio({
  logoTab,
  selectedLogo,
  logoConfig,
  isLoadingUrl,
  language,
  onTabChange,
  onSelectSticker,
  onRandomSticker,
  onClearLogo,
  onUploadFile,
  onLoadUrl,
  onLogoConfigChange,
}) {
  const t = (key) => getTranslation(language, key);
  const fileInputRef = useRef(null);
  const [showAllStickers, setShowAllStickers] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const visibleStickers = showAllStickers
    ? MEME_COLLECTION
    : MEME_COLLECTION.slice(0, INITIAL_VISIBLE);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  const handleUrlSubmit = async () => {
    if (!urlInput.trim() || isLoadingUrl) return;
    const ok = await onLoadUrl(urlInput.trim());
    if (ok) {
      setUrlInput("");
    }
  };

  return (
    <section className="bento-card" aria-labelledby="logo-heading">
      <div className="bento-card__header">
        <div className="bento-card__title-group">
          <ImageIcon size={17} strokeWidth={1.85} aria-hidden="true" />
          <div>
            <h2 id="logo-heading" className="bento-card__title">
              {t("sections.logoTitle")}
            </h2>
            <p className="bento-card__subtitle">{t("sections.logoSubtitle")}</p>
          </div>
        </div>

        <div className="logo-header-actions">
          <button
            type="button"
            className="ghost-btn"
            onClick={onRandomSticker}
            title={t("logo.random")}
          >
            <Shuffle size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>{t("logo.random")}</span>
          </button>

          {selectedLogo && (
            <button
              type="button"
              className="ghost-btn ghost-btn--danger"
              onClick={onClearLogo}
              title={t("logo.clearLogo")}
            >
              <Trash2 size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{t("logo.clearLogo")}</span>
            </button>
          )}
        </div>
      </div>

      {/* Source Tabs */}
      <div className="segmented-grid segmented-grid--4" role="tablist">
        {SOURCE_TABS.map(({ id, Icon }) => {
          const active = logoTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`seg-btn ${active ? "is-active" : ""}`}
              onClick={() => onTabChange(id)}
            >
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{t(`logo.tabs.${id}`)}</span>
            </button>
          );
        })}
      </div>

      {/* Active Logo Preview Pill */}
      {selectedLogo && (
        <div className="active-logo-bar">
          <img
            src={selectedLogo.src}
            alt={selectedLogo.name}
            className="active-logo-bar__thumb"
          />
          <div className="active-logo-bar__info">
            <span className="active-logo-bar__label">
              {t("logo.activeBadge")}
            </span>
            <strong className="active-logo-bar__name">{selectedLogo.name}</strong>
          </div>
          <button
            type="button"
            className="text-action-btn"
            onClick={onClearLogo}
          >
            {t("logo.clearLogo")}
          </button>
        </div>
      )}

      {/* Tab Panel: Sticker Gallery */}
      {logoTab === "gallery" && (
        <div className="sticker-panel">
          <div className="sticker-grid">
            {visibleStickers.map((sticker) => {
              const isSelected = selectedLogo?.id === sticker.id;
              return (
                <button
                  key={sticker.id}
                  type="button"
                  className={`sticker-tile ${isSelected ? "is-selected" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectSticker(sticker)}
                  title={sticker.name}
                >
                  <img
                    src={sticker.src}
                    alt={sticker.name}
                    loading="lazy"
                    decoding="async"
                    className="sticker-tile__img"
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="expand-btn"
            onClick={() => setShowAllStickers((prev) => !prev)}
          >
            {showAllStickers ? (
              <>
                <ChevronUp size={15} strokeWidth={2} aria-hidden="true" />
                <span>{t("logo.showLess")}</span>
              </>
            ) : (
              <>
                <ChevronDown size={15} strokeWidth={2} aria-hidden="true" />
                <span>{t("logo.showAll")}</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Tab Panel: Local File Upload */}
      {logoTab === "upload" && (
        <div
          className={`dropzone ${isDragging ? "is-dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,image/gif"
            className="sr-only"
            onChange={handleFileChange}
          />
          <button
            type="button"
            className="dropzone__trigger"
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="dropzone__icon" aria-hidden="true">
              <Upload size={20} strokeWidth={1.8} />
            </span>
            <span className="dropzone__title">{t("logo.uploadPrompt")}</span>
            <span className="dropzone__hint">{t("logo.uploadHint")}</span>
          </button>
        </div>
      )}

      {/* Tab Panel: Image URL */}
      {logoTab === "url" && (
        <div className="url-loader-panel">
          <div className="url-loader-row">
            <input
              type="url"
              className="studio-input"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={t("logo.urlPlaceholder")}
              aria-label={t("logo.tabs.url")}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                  handleUrlSubmit();
                }
              }}
            />
            <button
              type="button"
              className="secondary-btn"
              onClick={handleUrlSubmit}
              disabled={!urlInput.trim() || isLoadingUrl}
            >
              {isLoadingUrl ? (
                <>
                  <RefreshCw
                    size={15}
                    className="spin-icon"
                    aria-hidden="true"
                  />
                  <span>{t("logo.urlLoading")}</span>
                </>
              ) : (
                <span>{t("logo.urlLoad")}</span>
              )}
            </button>
          </div>
          <p className="field-hint">{t("logo.urlHint")}</p>
        </div>
      )}

      {/* Fine-tuning controls when a logo is active */}
      {selectedLogo && (
        <div className="logo-settings">
          <div className="field-block">
            <div className="field-label-row">
              <label htmlFor="logo-scale-slider" className="field-label">
                {t("logo.sizeLabel")}
              </label>
              <span className="mono-label value-pill">
                {Math.round(logoConfig.sizeRatio * 100)}%
              </span>
            </div>
            <input
              id="logo-scale-slider"
              type="range"
              className="studio-range"
              min={16}
              max={28}
              step={1}
              value={Math.round(logoConfig.sizeRatio * 100)}
              onChange={(e) =>
                onLogoConfigChange("sizeRatio", Number(e.target.value) / 100)
              }
            />
          </div>

          <div className="logo-settings__row">
            <div className="field-block">
              <span className="field-label">{t("logo.shapeLabel")}</span>
              <div className="segmented-grid segmented-grid--2">
                <button
                  type="button"
                  className={`seg-btn seg-btn--compact ${
                    logoConfig.shape === "circle" ? "is-active" : ""
                  }`}
                  aria-pressed={logoConfig.shape === "circle"}
                  onClick={() => onLogoConfigChange("shape", "circle")}
                >
                  <span>{t("logo.shapeCircle")}</span>
                </button>
                <button
                  type="button"
                  className={`seg-btn seg-btn--compact ${
                    logoConfig.shape === "rounded" ? "is-active" : ""
                  }`}
                  aria-pressed={logoConfig.shape === "rounded"}
                  onClick={() => onLogoConfigChange("shape", "rounded")}
                >
                  <span>{t("logo.shapeRounded")}</span>
                </button>
              </div>
            </div>

            <div className="halo-toggle-card">
              <div className="halo-toggle-card__top">
                <label htmlFor="logo-halo-toggle" className="field-label">
                  {t("logo.haloLabel")}
                </label>
                <input
                  id="logo-halo-toggle"
                  type="checkbox"
                  className="toggle-switch"
                  checked={logoConfig.halo}
                  onChange={(e) => onLogoConfigChange("halo", e.target.checked)}
                />
              </div>
              <p className="field-hint">{t("logo.haloHint")}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
