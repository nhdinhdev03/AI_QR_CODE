import { ArrowLeftRight } from "lucide-react";
import { useEffect, useState } from "react";
import { COLOR_PRESETS, normalizeHex } from "../utils/qrValidation";
import { getTranslation } from "../utils/translations";
import { DotPatternPreview, EyePatternPreview } from "./QrPatternIcons";

const DOT_STYLES = ["square", "rounded", "dots", "diamond"];
const EYE_STYLES = ["square", "rounded", "circle"];

/* eslint-disable react/prop-types */
export default function StyleCustomizer({
  options,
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
    <div className="design-panel">
      {/* 1-Click Quick Style Themes */}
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

      {/* Visual Geometry Selectors: Module Pattern & Corner Eyes */}
      <div className="geometry-grid">
        <div className="control-section">
          <span className="field-label">{t("style.dotStyle")}</span>
          <div className="segmented-grid segmented-grid--4">
            {DOT_STYLES.map((id) => {
              const active = options.dotStyle === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`seg-btn pattern-tile ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onChange("dotStyle", id)}
                >
                  <DotPatternPreview type={id} />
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
                  className={`seg-btn pattern-tile ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onChange("eyeStyle", eye)}
                >
                  <EyePatternPreview type={eye} />
                  <span>{t(`style.eyes.${eye}`)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
