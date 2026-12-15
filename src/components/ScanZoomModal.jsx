import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ScanLine,
  X,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { renderQrToCanvas } from "../utils/qrRenderer";
import { getTranslation } from "../utils/translations";

/* eslint-disable react/prop-types */
export default function ScanZoomModal({
  isOpen,
  onClose,
  renderConfig,
  payload,
  scannability,
  language,
}) {
  const t = (key) => getTranslation(language, key);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const canvasRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Manage body scroll lock, focus restoration, Escape & Tab trap
  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  // Draw crisp 420px QR code inside modal canvas
  useEffect(() => {
    if (!isOpen || !canvasRef.current || !renderConfig?.text) return undefined;
    let cancelled = false;
    renderQrToCanvas(canvasRef.current, { ...renderConfig, size: 420 }).catch(
      (err) => {
        if (!cancelled) console.error("Zoom modal QR render failed:", err);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [isOpen, renderConfig]);

  if (!isOpen) return null;

  const StatusIcon =
    scannability.status === "poor"
      ? AlertCircle
      : scannability.status === "warning"
      ? AlertTriangle
      : CheckCircle2;

  return (
    <div
      className="zoom-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="zoom-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="zoom-modal-title"
      >
        <div className="zoom-modal__header">
          <div className="bento-card__title-group">
            <ScanLine size={18} strokeWidth={1.9} aria-hidden="true" />
            <h2 id="zoom-modal-title" className="bento-card__title">
              {t("preview.zoomTitle")}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={t("preview.closeZoom")}
            title={t("preview.closeZoom")}
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="zoom-modal__stage">
          <canvas
            ref={canvasRef}
            className="zoom-modal__canvas"
            aria-label={t("preview.zoomTitle")}
          />
        </div>

        <div className="zoom-modal__meta">
          <span className={`status-pill status-pill--${scannability.status}`}>
            <StatusIcon size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>
              {t(`preview.scannability.${scannability.status}`)} ·{" "}
              {scannability.ratio ? `${scannability.ratio.toFixed(1)}:1` : "—"}
            </span>
          </span>
          <p className="zoom-modal__payload mono-label" title={payload}>
            {payload}
          </p>
          <p className="zoom-modal__hint">{t("preview.zoomHint")}</p>
        </div>
      </div>
    </div>
  );
}
