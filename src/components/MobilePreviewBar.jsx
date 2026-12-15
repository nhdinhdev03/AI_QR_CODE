import { Download, Maximize2 } from "lucide-react";
import { useEffect, useRef } from "react";
import { renderQrToCanvas } from "../utils/qrRenderer";
import { getTranslation } from "../utils/translations";

/* eslint-disable react/prop-types */
export default function MobilePreviewBar({
  visible,
  hasValidQr,
  renderConfig,
  scannability,
  language,
  onScrollToPreview,
  onOpenZoom,
  onDownloadPng,
  isExporting,
}) {
  const t = (key) => getTranslation(language, key);
  const miniCanvasRef = useRef(null);

  useEffect(() => {
    if (!visible || !hasValidQr || !miniCanvasRef.current || !renderConfig?.text) {
      return undefined;
    }

    let cancelled = false;
    const timer = setTimeout(() => {
      if (cancelled || !miniCanvasRef.current) return;
      renderQrToCanvas(miniCanvasRef.current, {
        ...renderConfig,
        size: 160,
        frame: { enabled: false, label: "" },
      }).catch(() => {});
    }, 100);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [visible, hasValidQr, renderConfig]);

  if (!visible || !hasValidQr) return null;

  return (
    <div className="mobile-preview-dock" role="region" aria-label={t("sections.previewTitle")}>
      <button
        type="button"
        className="mobile-preview-dock__thumb-btn"
        onClick={onScrollToPreview}
        aria-label={t("preview.mobileViewFull")}
        title={t("preview.mobileViewFull")}
      >
        <canvas ref={miniCanvasRef} className="mobile-preview-dock__canvas" />
        <span className="mobile-preview-dock__info">
          <strong className="mobile-preview-dock__status">
            {t(`preview.scannability.${scannability.status}`)}
          </strong>
          <span className="mobile-preview-dock__sub mono-label">
            {scannability.ratio ? `${scannability.ratio.toFixed(1)}:1` : "—"} ·{" "}
            {t("preview.mobileViewFull")}
          </span>
        </span>
      </button>

      <div className="mobile-preview-dock__actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onOpenZoom}
          aria-label={t("preview.zoomScan")}
          title={t("preview.zoomScan")}
        >
          <Maximize2 size={16} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="primary-btn mobile-preview-dock__cta"
          onClick={onDownloadPng}
          disabled={isExporting}
        >
          <Download size={16} strokeWidth={2} aria-hidden="true" />
          <span>{t("preview.downloadPng")}</span>
        </button>
      </div>
    </div>
  );
}
