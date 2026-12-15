import { Frame, Sliders } from "lucide-react";
import { getTranslation } from "../utils/translations";

const ECC_LEVELS = ["L", "M", "Q", "H"];

/* eslint-disable react/prop-types */
export default function FrameAdvancedPanel({
  options,
  hasLogo,
  language,
  onChange,
}) {
  const t = (key) => getTranslation(language, key);
  const framePresets = getTranslation(language, "framePresets") || [];

  const handleQuickCaption = (label) => {
    onChange("frameEnabled", true);
    onChange("frameLabel", label);
  };

  return (
    <div className="design-panel">
      {/* Bottom CTA Frame */}
      <div className="frame-control-box">
        <div className="frame-control-box__top">
          <label className="switch-row" htmlFor="frame-enabled">
            <Frame size={16} strokeWidth={1.8} aria-hidden="true" />
            <span className="field-label">{t("style.frameToggle")}</span>
          </label>
          <input
            id="frame-enabled"
            type="checkbox"
            className="toggle-switch"
            checked={options.frameEnabled}
            onChange={(e) => onChange("frameEnabled", e.target.checked)}
          />
        </div>

        {options.frameEnabled ? (
          <div className="frame-control-box__input">
            <input
              type="text"
              className="studio-input"
              maxLength={28}
              value={options.frameLabel}
              onChange={(e) => onChange("frameLabel", e.target.value)}
              placeholder={t("style.framePlaceholder")}
              aria-label={t("style.frameToggle")}
            />
          </div>
        ) : (
          <p className="field-hint">{t("style.frameHint")}</p>
        )}

        <div className="quick-captions">
          <span className="quick-captions__label">
            {t("style.framePresetsLabel")}
          </span>
          <div className="quick-captions__chips">
            {framePresets.map((caption) => {
              const isSelected =
                options.frameEnabled &&
                options.frameLabel.trim().toUpperCase() ===
                  caption.toUpperCase();
              return (
                <button
                  key={caption}
                  type="button"
                  className={`chip-btn ${isSelected ? "is-active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => handleQuickCaption(caption)}
                >
                  {caption}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Plain-Language Error Correction */}
      <div className="control-section">
        <span className="field-label">
          <Sliders size={14} strokeWidth={1.8} aria-hidden="true" />
          {t("style.errorCorrection")}
        </span>
        <div className="segmented-grid segmented-grid--4 ecc-grid">
          {ECC_LEVELS.map((lvl) => {
            const active = options.errorCorrectionLevel === lvl;
            const info = getTranslation(language, `style.eccLevels.${lvl}`);
            return (
              <button
                key={lvl}
                type="button"
                className={`seg-btn seg-btn--ecc ${active ? "is-active" : ""}`}
                aria-pressed={active}
                onClick={() => onChange("errorCorrectionLevel", lvl)}
              >
                <span className="seg-btn__top-row">
                  <strong className="mono-label">{info.code}</strong>
                  <span className="seg-btn__sub mono-label">{info.label}</span>
                </span>
                <span className="seg-btn__desc">{info.desc}</span>
              </button>
            );
          })}
        </div>
        {hasLogo && <p className="field-hint">{t("style.eccHint")}</p>}
      </div>

      {/* Quiet Zone Margin */}
      <div className="field-block">
        <div className="field-label-row">
          <label htmlFor="margin-slider" className="field-label">
            {t("style.quietZone")}
          </label>
          <span className="mono-label value-pill">{options.margin}</span>
        </div>
        <input
          id="margin-slider"
          type="range"
          className="studio-range"
          min={1}
          max={6}
          step={1}
          value={options.margin}
          onChange={(e) => onChange("margin", Number(e.target.value))}
        />
      </div>
    </div>
  );
}
