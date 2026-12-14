import {
  AlertCircle,
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { getTranslation } from "../utils/translations";

/* eslint-disable react/prop-types */
export default function QRPreviewStage({
  canvasRef,
  hasValidQr,
  isRendering,
  isExporting,
  copiedRecently,
  detectedType,
  moduleCount,
  exportSize,
  scannability,
  isInApp,
  language,
  onDownloadPng,
  onDownloadSvg,
  onCopyImage,
  onSaveHistory,
  onResetStudio,
  onBoostEcc,
  onOpenExternalBrowser,
  onCopyPageLink,
}) {
  const t = (key) => getTranslation(language, key);

  const StatusIcon =
    scannability.status === "poor"
      ? AlertCircle
      : scannability.status === "warning"
      ? AlertTriangle
      : CheckCircle2;

  return (
    <section className="bento-card preview-card" aria-labelledby="preview-heading">
      <div className="bento-card__header bento-card__header--compact">
        <div className="bento-card__title-group">
          <ScanLine size={17} strokeWidth={1.85} aria-hidden="true" />
          <h2 id="preview-heading" className="bento-card__title">
            {t("sections.previewTitle")}
          </h2>
        </div>

        <span
          className={`status-pill status-pill--${scannability.status}`}
          title={t(`preview.scannability.reasons.${scannability.reason}`)}
        >
          <StatusIcon size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>{t(`preview.scannability.${scannability.status}`)}</span>
        </span>
      </div>

      {/* Studio Backdrop Stage */}
      <div className="preview-stage">
        <div
          className={`preview-canvas-frame ${
            hasValidQr ? "is-ready" : "is-empty"
          } ${isRendering ? "is-updating" : ""}`}
        >
          <canvas
            ref={canvasRef}
            className="qr-canvas"
            aria-label={t("sections.previewTitle")}
            style={{ display: hasValidQr ? "block" : "none" }}
          />

          {!hasValidQr && (
            <div className="preview-empty">
              <div className="preview-empty__icon" aria-hidden="true">
                <ScanLine size={28} strokeWidth={1.6} />
              </div>
              <p className="preview-empty__title">{t("preview.emptyTitle")}</p>
              <p className="preview-empty__body">{t("preview.emptyBody")}</p>
            </div>
          )}
        </div>
      </div>

      {/* Actionable Scannability Advisory */}
      {scannability.status !== "excellent" && (
        <div
          className={`scan-advisory scan-advisory--${scannability.status}`}
          role="status"
        >
          <StatusIcon size={15} strokeWidth={2} aria-hidden="true" />
          <div className="scan-advisory__content">
            <span>{t(`preview.scannability.reasons.${scannability.reason}`)}</span>
            {scannability.reason === "lowEccWithLogo" && (
              <button
                type="button"
                className="scan-advisory__action"
                onClick={onBoostEcc}
              >
                {t("style.eccAutoTip")}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Telemetry Strip */}
      <div className="telemetry-grid">
        <div className="telemetry-cell">
          <span className="telemetry-cell__label">{t("preview.detectedType")}</span>
          <strong className="telemetry-cell__value">
            {hasValidQr ? t(`tabs.${detectedType}`) : "—"}
          </strong>
        </div>
        <div className="telemetry-cell">
          <span className="telemetry-cell__label">{t("preview.contrast")}</span>
          <strong className="telemetry-cell__value mono-label">
            {scannability.ratio ? `${scannability.ratio.toFixed(1)}:1` : "—"}
          </strong>
        </div>
        <div className="telemetry-cell">
          <span className="telemetry-cell__label">{t("preview.matrix")}</span>
          <strong className="telemetry-cell__value mono-label">
            {hasValidQr && moduleCount ? `${moduleCount}×${moduleCount}` : "—"}
          </strong>
        </div>
      </div>

      {/* Primary Action (Single High-Emphasis CTA) */}
      <div className="export-actions">
        <button
          type="button"
          className="primary-btn primary-btn--full"
          onClick={onDownloadPng}
          disabled={!hasValidQr || isExporting}
        >
          <Download size={17} strokeWidth={2} aria-hidden="true" />
          <span>{t("preview.downloadPng")}</span>
          <span className="primary-btn__meta mono-label">{exportSize}px</span>
        </button>

        {/* Secondary Subordinate Actions */}
        <div className="secondary-actions-row">
          <button
            type="button"
            className="secondary-btn"
            onClick={onDownloadSvg}
            disabled={!hasValidQr || isExporting}
          >
            <FileCode2 size={15} strokeWidth={1.85} aria-hidden="true" />
            <span>{t("preview.downloadSvg")}</span>
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={onCopyImage}
            disabled={!hasValidQr || isExporting}
          >
            {copiedRecently ? (
              <>
                <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                <span>{t("preview.copied")}</span>
              </>
            ) : (
              <>
                <Copy size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{t("preview.copyImage")}</span>
              </>
            )}
          </button>
        </div>

        <div className="utility-actions-row">
          <button
            type="button"
            className="ghost-btn"
            onClick={onSaveHistory}
            disabled={!hasValidQr}
          >
            <Bookmark size={14} strokeWidth={1.85} aria-hidden="true" />
            <span>{t("preview.saveSnapshot")}</span>
          </button>

          <button
            type="button"
            className="ghost-btn"
            onClick={onResetStudio}
          >
            <RotateCcw size={14} strokeWidth={1.85} aria-hidden="true" />
            <span>{t("preview.resetAll")}</span>
          </button>
        </div>
      </div>

      {/* In-App Browser Guidance */}
      {isInApp && (
        <div className="inapp-notice">
          <div className="inapp-notice__copy">
            <strong>{t("preview.inAppTitle")}</strong>
            <p>{t("preview.inAppBody")}</p>
          </div>
          <div className="inapp-notice__actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={onOpenExternalBrowser}
            >
              <ExternalLink size={14} strokeWidth={1.85} aria-hidden="true" />
              <span>{t("preview.openBrowser")}</span>
            </button>
            <button
              type="button"
              className="ghost-btn"
              onClick={onCopyPageLink}
            >
              <Copy size={14} strokeWidth={1.85} aria-hidden="true" />
              <span>{t("preview.copyPageLink")}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
