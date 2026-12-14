import { Link2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { pickRandomSticker } from "../assets/memeCollection";
import { useTheme } from "../contexts/ThemeContext";
import {
  detectInAppBrowser,
  loadImageFromExternalUrl,
  readUploadedImageFile,
} from "../utils/imageLoader";
import { renderQrToCanvas, renderQrToSvgString } from "../utils/qrRenderer";
import {
  buildStructuredPayload,
  evaluateScannability,
  validateQrPayload,
} from "../utils/qrValidation";
import {
  clearQrHistory,
  loadQrHistory,
  removeQrHistoryEntry,
  saveQrHistoryEntry,
} from "../utils/storage";
import { getTranslation } from "../utils/translations";
import ContentForm from "./ContentForm";
import ContentTypeTabs from "./ContentTypeTabs";
import LogoStudio from "./LogoStudio";
import QRPreviewStage from "./QRPreviewStage";
import RecentHistory from "./RecentHistory";
import StyleCustomizer from "./StyleCustomizer";
import ToastContainer from "./ToastContainer";

const DEFAULT_FIELDS = {
  url: "https://example.com",
  text: "",
  wifiSsid: "",
  wifiPassword: "",
  wifiEncryption: "WPA",
  wifiHidden: false,
  emailTo: "",
  emailSubject: "",
  emailBody: "",
  phoneNumber: "",
  smsNumber: "",
  smsMessage: "",
  geoLat: "",
  geoLng: "",
};

const DEFAULT_STYLE = {
  fgColor: "#0F172A",
  bgColor: "#FFFFFF",
  dotStyle: "rounded",
  eyeStyle: "rounded",
  errorCorrectionLevel: "H",
  margin: 2,
  exportSize: 1024,
  frameEnabled: false,
  frameLabel: "SCAN ME",
};

const DEFAULT_LOGO_CONFIG = {
  sizeRatio: 0.22,
  shape: "circle",
  halo: true,
};

export default function QRCodeGenerator() {
  const { language } = useTheme();
  const t = useCallback((key) => getTranslation(language, key), [language]);

  const [mode, setMode] = useState("url");
  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const [styleOptions, setStyleOptions] = useState(DEFAULT_STYLE);

  const [logoTab, setLogoTab] = useState("gallery");
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [logoConfig, setLogoConfig] = useState(DEFAULT_LOGO_CONFIG);
  const [isLoadingLogoUrl, setIsLoadingLogoUrl] = useState(false);

  const [moduleCount, setModuleCount] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedRecently, setCopiedRecently] = useState(false);

  const [history, setHistory] = useState(() => loadQrHistory());
  const [toasts, setToasts] = useState([]);

  const previewCanvasRef = useRef(null);
  const toastTimersRef = useRef(new Map());
  const copyTimerRef = useRef(null);

  const isInApp = useMemo(() => detectInAppBrowser(), []);

  // Toast helpers with guaranteed cleanup
  const dismissToast = useCallback((id) => {
    const timer = toastTimersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (message, variant = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }]);
      const timer = setTimeout(() => {
        dismissToast(id);
      }, 3600);
      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Compute compiled QR payload & validation
  const payload = useMemo(
    () => buildStructuredPayload(mode, fields),
    [mode, fields]
  );

  const validation = useMemo(() => validateQrPayload(payload), [payload]);
  const hasValidQr = validation.isValid;

  const validationError = useMemo(() => {
    if (!payload.trim()) return "";
    if (!validation.isValid && validation.errorKey) {
      return t(validation.errorKey);
    }
    return "";
  }, [payload, validation, t]);

  const scannability = useMemo(
    () =>
      evaluateScannability({
        fgColor: styleOptions.fgColor,
        bgColor: styleOptions.bgColor,
        hasLogo: Boolean(selectedLogo),
        errorCorrectionLevel: styleOptions.errorCorrectionLevel,
      }),
    [
      styleOptions.fgColor,
      styleOptions.bgColor,
      styleOptions.errorCorrectionLevel,
      selectedLogo,
    ]
  );

  // Build render configuration object
  const buildRenderConfig = useCallback(
    (targetSize) => ({
      text: payload,
      size: targetSize,
      margin: styleOptions.margin,
      errorCorrectionLevel: styleOptions.errorCorrectionLevel,
      fgColor: styleOptions.fgColor,
      bgColor: styleOptions.bgColor,
      dotStyle: styleOptions.dotStyle,
      eyeStyle: styleOptions.eyeStyle,
      logo: selectedLogo
        ? {
            src: selectedLogo.src,
            sizeRatio: logoConfig.sizeRatio,
            shape: logoConfig.shape,
            halo: logoConfig.halo,
          }
        : null,
      frame: {
        enabled: styleOptions.frameEnabled,
        label: styleOptions.frameLabel,
      },
    }),
    [payload, styleOptions, selectedLogo, logoConfig]
  );

  // Live debounced high-DPI canvas preview render (zero flicker, cancellation-safe)
  useEffect(() => {
    if (!hasValidQr || !previewCanvasRef.current) {
      setModuleCount(0);
      return undefined;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      if (cancelled || !previewCanvasRef.current) return;
      setIsRendering(true);
      try {
        const result = await renderQrToCanvas(
          previewCanvasRef.current,
          buildRenderConfig(640)
        );
        if (!cancelled) {
          setModuleCount(result.moduleCount);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("QR render error:", err);
        }
      } finally {
        if (!cancelled) {
          setIsRendering(false);
        }
      }
    }, 80);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [hasValidQr, buildRenderConfig]);

  // Content handlers
  const handleFieldChange = useCallback((key, value) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleClearActiveInput = useCallback(() => {
    setFields((prev) => {
      if (mode === "url") return { ...prev, url: "" };
      if (mode === "text") return { ...prev, text: "" };
      return prev;
    });
  }, [mode]);

  const handleApplyTemplate = useCallback((template) => {
    setMode(template.mode);
    setFields((prev) => ({ ...prev, ...template.fields }));
  }, []);

  // Style handlers
  const handleStyleChange = useCallback((key, value) => {
    setStyleOptions((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSwapColors = useCallback(() => {
    setStyleOptions((prev) => ({
      ...prev,
      fgColor: prev.bgColor,
      bgColor: prev.fgColor,
    }));
  }, []);

  const handleApplyPreset = useCallback((preset) => {
    setStyleOptions((prev) => ({
      ...prev,
      fgColor: preset.fg,
      bgColor: preset.bg,
    }));
  }, []);

  const ensureSafeEccForLogo = useCallback(() => {
    setStyleOptions((prev) => {
      if (prev.errorCorrectionLevel === "L" || prev.errorCorrectionLevel === "M") {
        return { ...prev, errorCorrectionLevel: "H" };
      }
      return prev;
    });
  }, []);

  const handleBoostEcc = useCallback(() => {
    setStyleOptions((prev) => ({ ...prev, errorCorrectionLevel: "H" }));
    pushToast(t("toasts.eccUpgraded"), "info");
  }, [pushToast, t]);

  // Logo handlers
  const handleLogoTabChange = useCallback(
    (nextTab) => {
      setLogoTab(nextTab);
      if (nextTab === "none" && selectedLogo) {
        setSelectedLogo(null);
        pushToast(t("toasts.logoRemoved"), "info");
      }
    },
    [selectedLogo, pushToast, t]
  );

  const handleSelectSticker = useCallback(
    (sticker) => {
      setSelectedLogo(sticker);
      ensureSafeEccForLogo();
    },
    [ensureSafeEccForLogo]
  );

  const handleRandomSticker = useCallback(() => {
    const nextSticker = pickRandomSticker(selectedLogo?.id);
    setSelectedLogo(nextSticker);
    setLogoTab("gallery");
    ensureSafeEccForLogo();
    pushToast(t("toasts.logoRandomized"), "success");
  }, [selectedLogo, ensureSafeEccForLogo, pushToast, t]);

  const handleClearLogo = useCallback(() => {
    setSelectedLogo(null);
    pushToast(t("toasts.logoRemoved"), "info");
  }, [pushToast, t]);

  const handleUploadFile = useCallback(
    async (file) => {
      try {
        const uploaded = await readUploadedImageFile(file);
        setSelectedLogo(uploaded);
        ensureSafeEccForLogo();
        pushToast(t("toasts.logoUploaded"), "success");
      } catch (err) {
        pushToast(t(err?.message || "errors.imageLoadFailed"), "danger");
      }
    },
    [ensureSafeEccForLogo, pushToast, t]
  );

  const handleLoadUrl = useCallback(
    async (url) => {
      setIsLoadingLogoUrl(true);
      try {
        const loaded = await loadImageFromExternalUrl(url);
        setSelectedLogo(loaded);
        ensureSafeEccForLogo();
        pushToast(t("toasts.logoUrlLoaded"), "success");
        return true;
      } catch (err) {
        pushToast(t(err?.message || "errors.corsError"), "danger");
        return false;
      } finally {
        setIsLoadingLogoUrl(false);
      }
    },
    [ensureSafeEccForLogo, pushToast, t]
  );

  const handleLogoConfigChange = useCallback((key, value) => {
    setLogoConfig((prev) => ({ ...prev, [key]: value }));
  }, []);

  // History persistence helper
  const recordHistory = useCallback(() => {
    if (!hasValidQr) return;
    const updated = saveQrHistoryEntry({
      mode,
      fields,
      payload,
      fgColor: styleOptions.fgColor,
      bgColor: styleOptions.bgColor,
      dotStyle: styleOptions.dotStyle,
      eyeStyle: styleOptions.eyeStyle,
      errorCorrectionLevel: styleOptions.errorCorrectionLevel,
      margin: styleOptions.margin,
      frameEnabled: styleOptions.frameEnabled,
      frameLabel: styleOptions.frameLabel,
    });
    setHistory(updated);
  }, [hasValidQr, mode, fields, payload, styleOptions]);

  // Export PNG (high-resolution offscreen canvas)
  const handleDownloadPng = useCallback(async () => {
    if (!hasValidQr) return;
    setIsExporting(true);
    try {
      const exportCanvas = document.createElement("canvas");
      await renderQrToCanvas(
        exportCanvas,
        buildRenderConfig(styleOptions.exportSize)
      );
      const dataUrl = exportCanvas.toDataURL("image/png", 1.0);
      const filename = `qr-studio-${Date.now()}.png`;

      if (isInApp && navigator.share && exportCanvas.toBlob) {
        exportCanvas.toBlob(async (blob) => {
          if (blob) {
            try {
              const file = new File([blob], filename, { type: "image/png" });
              await navigator.share({ files: [file], title: "QR Studio" });
              return;
            } catch {
              // Fallback to anchor download below
            }
          }
          const link = document.createElement("a");
          link.download = filename;
          link.href = dataUrl;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }, "image/png");
      } else {
        const link = document.createElement("a");
        link.download = filename;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      recordHistory();
      pushToast(t("toasts.downloadedPng"), "success");
    } catch (err) {
      console.error("PNG export failed:", err);
      pushToast(t("errors.exportFailed"), "danger");
    } finally {
      setIsExporting(false);
    }
  }, [
    hasValidQr,
    buildRenderConfig,
    styleOptions.exportSize,
    isInApp,
    recordHistory,
    pushToast,
    t,
  ]);

  // Export scalable SVG
  const handleDownloadSvg = useCallback(async () => {
    if (!hasValidQr) return;
    setIsExporting(true);
    try {
      const svgMarkup = await renderQrToSvgString(
        buildRenderConfig(styleOptions.exportSize)
      );
      const blob = new Blob([svgMarkup], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `qr-studio-${Date.now()}.svg`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      recordHistory();
      pushToast(t("toasts.downloadedSvg"), "success");
    } catch (err) {
      console.error("SVG export failed:", err);
      pushToast(t("errors.exportFailed"), "danger");
    } finally {
      setIsExporting(false);
    }
  }, [hasValidQr, buildRenderConfig, styleOptions.exportSize, recordHistory, pushToast, t]);

  // Copy crisp PNG directly to clipboard (no alert!)
  const handleCopyImage = useCallback(async () => {
    if (!hasValidQr) return;
    setIsExporting(true);
    try {
      if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
        throw new Error("unsupported");
      }
      const exportCanvas = document.createElement("canvas");
      await renderQrToCanvas(exportCanvas, buildRenderConfig(1024));
      const blob = await new Promise((resolve) =>
        exportCanvas.toBlob(resolve, "image/png")
      );
      if (!blob) throw new Error("blob_failed");

      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);

      setCopiedRecently(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedRecently(false), 2200);

      pushToast(t("toasts.copiedImage"), "success");
    } catch {
      pushToast(t("errors.copyFailed"), "danger");
    } finally {
      setIsExporting(false);
    }
  }, [hasValidQr, buildRenderConfig, pushToast, t]);

  const handleSaveSnapshot = useCallback(() => {
    if (!hasValidQr) return;
    recordHistory();
    pushToast(t("toasts.savedHistory"), "success");
  }, [hasValidQr, recordHistory, pushToast, t]);

  const handleResetStudio = useCallback(() => {
    setMode("url");
    setFields(DEFAULT_FIELDS);
    setStyleOptions(DEFAULT_STYLE);
    setSelectedLogo(null);
    setLogoConfig(DEFAULT_LOGO_CONFIG);
    setLogoTab("gallery");
    pushToast(t("toasts.studioReset"), "info");
  }, [pushToast, t]);

  const handleRestoreHistory = useCallback(
    (item) => {
      if (item.mode) setMode(item.mode);
      if (item.fields) {
        setFields((prev) => ({ ...prev, ...item.fields }));
      } else if (item.payload) {
        setMode("text");
        setFields((prev) => ({ ...prev, text: item.payload }));
      }
      setStyleOptions((prev) => ({
        ...prev,
        fgColor: item.fgColor || prev.fgColor,
        bgColor: item.bgColor || prev.bgColor,
        dotStyle: item.dotStyle || prev.dotStyle,
        eyeStyle: item.eyeStyle || prev.eyeStyle,
        errorCorrectionLevel:
          item.errorCorrectionLevel || prev.errorCorrectionLevel,
        margin: item.margin ?? prev.margin,
        frameEnabled: Boolean(item.frameEnabled),
        frameLabel: item.frameLabel || "SCAN ME",
      }));
      pushToast(t("toasts.restoredHistory"), "success");
    },
    [pushToast, t]
  );

  const handleRemoveHistory = useCallback((id) => {
    setHistory(removeQrHistoryEntry(id));
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory(clearQrHistory());
  }, []);

  const handleOpenExternalBrowser = useCallback(() => {
    const currentUrl = window.location.href;
    window.open(currentUrl, "_blank", "noopener,noreferrer");
  }, []);

  const handleCopyPageLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      pushToast(t("toasts.copiedLink"), "success");
    } catch {
      pushToast(t("errors.copyFailed"), "danger");
    }
  }, [pushToast, t]);

  return (
    <>
      <div className="studio-grid">
        {/* Left 7-col Controls Workbench */}
        <div className="studio-column studio-column--controls">
          <section className="bento-card" aria-labelledby="content-heading">
            <div className="bento-card__header">
              <div className="bento-card__title-group">
                <Link2 size={17} strokeWidth={1.85} aria-hidden="true" />
                <div>
                  <h2 id="content-heading" className="bento-card__title">
                    {t("sections.contentTitle")}
                  </h2>
                  <p className="bento-card__subtitle">
                    {t("sections.contentSubtitle")}
                  </p>
                </div>
              </div>
            </div>

            <ContentTypeTabs
              activeMode={mode}
              onChange={setMode}
              language={language}
            />

            <ContentForm
              mode={mode}
              fields={fields}
              payload={payload}
              validationError={validationError}
              language={language}
              onFieldChange={handleFieldChange}
              onApplyTemplate={handleApplyTemplate}
              onClear={handleClearActiveInput}
            />
          </section>

          <StyleCustomizer
            options={styleOptions}
            hasLogo={Boolean(selectedLogo)}
            language={language}
            onChange={handleStyleChange}
            onSwapColors={handleSwapColors}
            onApplyPreset={handleApplyPreset}
          />

          <LogoStudio
            logoTab={logoTab}
            selectedLogo={selectedLogo}
            logoConfig={logoConfig}
            isLoadingUrl={isLoadingLogoUrl}
            language={language}
            onTabChange={handleLogoTabChange}
            onSelectSticker={handleSelectSticker}
            onRandomSticker={handleRandomSticker}
            onClearLogo={handleClearLogo}
            onUploadFile={handleUploadFile}
            onLoadUrl={handleLoadUrl}
            onLogoConfigChange={handleLogoConfigChange}
          />
        </div>

        {/* Right 5-col Sticky Live Studio Preview + History */}
        <aside className="studio-column studio-column--preview">
          <div className="sticky-preview-stack">
            <QRPreviewStage
              canvasRef={previewCanvasRef}
              hasValidQr={hasValidQr}
              isRendering={isRendering}
              isExporting={isExporting}
              copiedRecently={copiedRecently}
              detectedType={validation.type}
              moduleCount={moduleCount}
              exportSize={styleOptions.exportSize}
              scannability={scannability}
              isInApp={isInApp}
              language={language}
              onDownloadPng={handleDownloadPng}
              onDownloadSvg={handleDownloadSvg}
              onCopyImage={handleCopyImage}
              onSaveHistory={handleSaveSnapshot}
              onResetStudio={handleResetStudio}
              onBoostEcc={handleBoostEcc}
              onOpenExternalBrowser={handleOpenExternalBrowser}
              onCopyPageLink={handleCopyPageLink}
            />

            <RecentHistory
              items={history}
              language={language}
              onRestore={handleRestoreHistory}
              onRemove={handleRemoveHistory}
              onClearAll={handleClearHistory}
            />
          </div>
        </aside>
      </div>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
