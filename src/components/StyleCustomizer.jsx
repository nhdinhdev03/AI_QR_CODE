import {
  ArrowLeftRight,
  Circle,
  Diamond,
  Frame,
  Layers,
  Palette,
  Sliders,
  Square,
} from "lucide-react";
import { useEffect, useState } from "react";
import { COLOR_PRESETS, normalizeHex } from "../utils/qrValidation";
import { getTranslation } from "../utils/translations";

const DOT_STYLES = [
  { id: "square", Icon: Square },
  { id: "rounded", Icon: Layers },
  { id: "dots", Icon: Circle },
  { id: "diamond", Icon: Diamond },
];

const EYE_STYLES = ["square", "rounded", "circle"];
const ECC_LEVELS = ["L", "M", "Q", "H"];
const EXPORT_SCALES = [
  { value: 512, label: "512px", tag: "1x" },
  { value: 1024, label: "1024px", tag: "2x HD" },
  { value: 2048, label: "2048px", tag: "4x Print" },
];

/* eslint-disable react/prop-types */
export default function StyleCustomizer({
  options,
  hasLogo,
  language,
  onChange,
  onSwapColors,
  onApplyPreset,
}) {
  const t = (key) => getTranslation(language, key);

  const [fgDraft, setFgDraft] = useState(options.fgColor);
  const [bgDraft, setBgDraft] = useState(options.bgColor);

  useEffect(() => {
    setFgDraft(options.fgColor);
  }, [options.fgColor]);

  useEffect(() => {
    setBgDraft(options.bgColor);
  }, [options.bgColor]);

  const handleHexInput = (field, rawValue, setDraft) => {
    setDraft(rawValue);
    const normalized = normalizeHex(rawValue);
    if (normalized) {
      onChange(field, normalized);
    }
  };

  return (
    <section className="bento-card" aria-labelledby="design-heading">
      <div className="bento-card__header">
        <div className="bento-card__title-group">
          <Palette size={17} strokeWidth={1.85} aria-hidden="true" />
          <div>
            <h2 id="design-heading" className="bento-card__title">
              {t("sections.designTitle")}
            </h2>
            <p className="bento-card__subtitle">
              {t("sections.designSubtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Curated Color Presets */}
      <div className="control-section">
        <span className="field-label">{t("presets.label")}</span>
        <div className="preset-grid">
          {COLOR_PRESETS.map((preset) => {
            const isSelected =
              options.fgColor.toUpperCase() === preset.fg.toUpperCase() &&
              options.bgColor.toUpperCase() === preset.bg.toUpperCase();
            return (
              <button
                key={preset.id}
                type="button"
                className={`preset-pill ${isSelected ? "is-active" : ""}`}
                onClick={() => onApplyPreset(preset)}
                aria-pressed={isSelected}
              >
                <span
                  className="preset-swatch"
                  style={{
                    backgroundColor: preset.bg,
                    borderColor: preset.fg,
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="preset-swatch__inner"
                    style={{ backgroundColor: preset.fg }}
                  />
                </span>
                <span>{t(preset.nameKey)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Pickers + Swap */}
      <div className="color-pair-row">
        <div className="field-block">
          <label htmlFor="fg-color-text" className="field-label">
            {t("style.foreground")}
          </label>
          <div className="color-control">
            <input
              type="color"
              className="color-swatch-input"
              aria-label={t("style.foreground")}
              value={options.fgColor}
              onChange={(e) => onChange("fgColor", e.target.value.toUpperCase())}
            />
            <input
              id="fg-color-text"
              type="text"
              className="studio-input mono-input"
              value={fgDraft}
              onChange={(e) => handleHexInput("fgColor", e.target.value, setFgDraft)}
              onBlur={() => setFgDraft(options.fgColor)}
              maxLength={7}
              spellCheck={false}
            />
          </div>
        </div>

        <button
          type="button"
          className="swap-btn"
          onClick={onSwapColors}
          aria-label={t("style.swapColors")}
          title={t("style.swapColors")}
        >
          <ArrowLeftRight size={16} strokeWidth={1.85} aria-hidden="true" />
        </button>

        <div className="field-block">
          <label htmlFor="bg-color-text" className="field-label">
            {t("style.background")}
          </label>
          <div className="color-control">
            <input
              type="color"
              className="color-swatch-input"
              aria-label={t("style.background")}
              value={options.bgColor}
              onChange={(e) => onChange("bgColor", e.target.value.toUpperCase())}
            />
            <input
              id="bg-color-text"
              type="text"
              className="studio-input mono-input"
              value={bgDraft}
              onChange={(e) => handleHexInput("bgColor", e.target.value, setBgDraft)}
              onBlur={() => setBgDraft(options.bgColor)}
              maxLength={7}
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      {/* Geometry: Dot Style & Corner Eye Style */}
      <div className="geometry-grid">
        <div className="control-section">
          <span className="field-label">{t("style.dotStyle")}</span>
          <div className="segmented-grid segmented-grid--4">
            {DOT_STYLES.map(({ id, Icon }) => {
              const active = options.dotStyle === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`seg-btn seg-btn--tile ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onChange("dotStyle", id)}
                >
                  <Icon size={16} strokeWidth={1.85} aria-hidden="true" />
                  <span>{t(`style.dots.${id}`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="control-section">
          <span className="field-label">{t("style.eyeStyle")}</span>
          <div className="segmented-grid segmented-grid--3">
            {EYE_STYLES.map((eye) => {
              const active = options.eyeStyle === eye;
              return (
                <button
                  key={eye}
                  type="button"
                  className={`seg-btn seg-btn--tile ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onChange("eyeStyle", eye)}
                >
                  <span>{t(`style.eyes.${eye}`)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Caption Frame */}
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
      </div>

      {/* Technical Controls: ECC, Margin, Export Scale */}
      <div className="tech-controls">
        <div className="control-section">
          <div className="field-label-row">
            <span className="field-label">
              <Sliders size={14} strokeWidth={1.8} aria-hidden="true" />
              {t("style.errorCorrection")}
            </span>
          </div>
          <div className="segmented-grid segmented-grid--4">
            {ECC_LEVELS.map((lvl) => {
              const active = options.errorCorrectionLevel === lvl;
              const info = getTranslation(language, `style.eccLevels.${lvl}`);
              return (
                <button
                  key={lvl}
                  type="button"
                  className={`seg-btn seg-btn--stack ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onChange("errorCorrectionLevel", lvl)}
                >
                  <strong className="mono-label">{info.code}</strong>
                  <span className="seg-btn__sub mono-label">{info.label}</span>
                </button>
              );
            })}
          </div>
          {hasLogo && (
            <p className="field-hint">{t("style.eccHint")}</p>
          )}
        </div>

        <div className="sliders-row">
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

          <div className="field-block">
            <span className="field-label">{t("style.exportResolution")}</span>
            <div className="segmented-grid segmented-grid--3">
              {EXPORT_SCALES.map((item) => {
                const active = options.exportSize === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    className={`seg-btn seg-btn--compact ${
                      active ? "is-active" : ""
                    }`}
                    aria-pressed={active}
                    onClick={() => onChange("exportSize", item.value)}
                  >
                    <span className="mono-label">{item.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
