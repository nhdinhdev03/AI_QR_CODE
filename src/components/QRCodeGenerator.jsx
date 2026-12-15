import { Frame, Image as ImageIcon, Palette } from "lucide-react";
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
  clearModeFields,
  evaluateScannability,
  hasActiveModeContent,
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
import FrameAdvancedPanel from "./FrameAdvancedPanel";
import LogoStudio from "./LogoStudio";
import MobilePreviewBar from "./MobilePreviewBar";
import QRPreviewStage from "./QRPreviewStage";
import RecentHistory from "./RecentHistory";
import ScanZoomModal from "./ScanZoomModal";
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

const DESIGN_TABS = [
  { id: "style", Icon: Palette },
  { id: "logo", Icon: ImageIcon },
  { id: "frame", Icon: Frame },
];

export default function QRCodeGenerator() {
  const { language } = useTheme();
  const t = useCallback((key) => getTranslation(language, key), [language]);

  const [mode, setMode] = useState("url");
  const [fields, setFields] = useState(DEFAULT_FIELDS);
  const [isDemoUntouched, setIsDemoUntouched] = useState(true);
  const [styleOptions, setStyleOptions] = useState(DEFAULT_STYLE);

  const [designTab, setDesignTab] = useState("style");
  const [logoTab, setLogoTab] = useState("gallery");
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [logoConfig, setLogoConfig] = useState(DEFAULT_LOGO_CONFIG);
  const [isLoadingLogoUrl, setIsLoadingLogoUrl] = useState(false);

  const [moduleCount, setModuleCount] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isPreviewInView, setIsPreviewInView] = useState(true);

  const [history, setHistory] = useState(() => loadQrHistory());
  const [toasts, setToasts] = useState([]);

  const previewCardRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const designTabRefs = useRef([]);
  const toastTimersRef = useRef(new Map());
  const copyTimerRef = useRef(null);

  const isInApp = useMemo(() => detectInAppBrowser(), []);

  // Track visibility of main preview stage for sticky mobile dock
  useEffect(() => {
    const el = previewCardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsPreviewInView(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  const hasActiveContent = useMemo(
    () => hasActiveModeContent(mode, fields),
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

  const liveRenderConfig = useMemo(
    () => buildRenderConfig(640),
    [buildRenderConfig]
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
          liveRenderConfig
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
  }, [hasValidQr, liveRenderConfig]);

  // Content handlers
  const handleFieldChange = useCallback((key, value) => {
    if (key === "url") {
      setIsDemoUntouched(false);
    }
    setFields((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleClearActiveInput = useCallback(() => {
    if (mode === "url") {
      setIsDemoUntouched(false);
    }
    setFields((prev) => clearModeFields(mode, prev));
  }, [mode]);

  const handlePasteClipboard = useCallback(async () => {
    try {
      if (!navigator.clipboard?.readText) {
        throw new Error("unsupported");
      }
      const raw = await navigator.clipboard.readText();
      const text = raw.trim();
      if (!text) return;

      setFields((prev) => {
        switch (mode) {
          case "url":
            setIsDemoUntouched(false);
            return { ...prev, url: text };
          case "text":
            return { ...prev, text };
          case "email":
            return { ...prev, emailTo: text.replace(/^mailto:/i, "") };
          case "phone":
            return { ...prev, phoneNumber: text.replace(/^tel:/i, "") };
          case "sms":
            return { ...prev, smsNumber: text.replace(/^sms:/i, "").split(":")[0] };
          default:
            return prev;
        }
      });
      pushToast(t("toasts.pastedClipboard"), "success");
    } catch {
      pushToast(t("errors.pasteDenied"), "info");
    }
  }, [mode, pushToast, t]);

  const handleApplyTemplate = useCallback((template) => {
    setMode(template.mode);
    setIsDemoUntouched(false);
    setFields((prev) => ({ ...prev, ...template.fields }));
  }, []);

  // Design tab keyboard navigation
  const handleDesignTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % DESIGN_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + DESIGN_TABS.length) % DESIGN_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = DESIGN_TABS.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      setDesignTab(DESIGN_TABS[nextIndex].id);
      designTabRefs.current[nextIndex]?.focus();
    }
  };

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
      dotStyle: preset.dotStyle || prev.dotStyle,
      eyeStyle: preset.eyeStyle || prev.eyeStyle,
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
  }, [
    hasValidQr,
    buildRenderConfig,
    styleOptions.exportSize,
    recordHistory,
    pushToast,
    t,
  ]);

  // Copy crisp PNG directly to clipboard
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

  const handleCopyPayload = useCallback(async () => {
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload);
      pushToast(t("toasts.copiedPayload"), "success");
    } catch {
      pushToast(t("errors.copyFailed"), "danger");
    }
  }, [payload, pushToast, t]);

  const handleSaveSnapshot = useCallback(() => {
    if (!hasValidQr) return;
    recordHistory();
    pushToast(t("toasts.savedHistory"), "success");
  }, [hasValidQr, recordHistory, pushToast, t]);

  const handleResetStudio = useCallback(() => {
    setMode("url");
    setFields(DEFAULT_FIELDS);
    setIsDemoUntouched(true);
    setStyleOptions(DEFAULT_STYLE);
    setSelectedLogo(null);
    setLogoConfig(DEFAULT_LOGO_CONFIG);
    setDesignTab("style");
    setLogoTab("gallery");
    pushToast(t("toasts.studioReset"), "info");
  }, [pushToast, t]);

  const handleRestoreHistory = useCallback(
    (item) => {
      if (item.mode) setMode(item.mode);
      setIsDemoUntouched(false);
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

  const handleScrollToPreview = useCallback(() => {
    previewCardRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  const handleOpenExternalBrowser = useCallback(() => {
    window.open(window.location.href, "_blank", "noopener,noreferrer");
  }, []);

  const handleCopyPageLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      pushToast(t("toasts.copiedLink"), "success");
    } catch {
      pushToast(t("errors.copyFailed"), "danger");
    }
  }, [pushToast, t]);

  const hasFrameOrAdvancedChanges =
    styleOptions.frameEnabled ||
    styleOptions.margin !== DEFAULT_STYLE.margin ||
    styleOptions.errorCorrectionLevel !== DEFAULT_STYLE.errorCorrectionLevel;

  return (
    <>
      <div className="studio-grid">
        {/* Left 7-col Guided 2-Step Workbench */}
        <div className="studio-column studio-column--controls">
          {/* Step 1: Content & Payload */}
          <section className="bento-card" aria-labelledby="content-heading">
            <div className="bento-card__header">
              <div className="bento-card__title-group">
                <span className="step-badge mono-label" aria-hidden="true">
                  1
                </span>
                <div>
                  <h2 id="content-heading" className="bento-card__title">
                    {t("steps.step1")}
                  </h2>
                  <p className="bento-card__subtitle">{t("steps.step1Sub")}</p>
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
              hasActiveContent={hasActiveContent}
              isDemoUntouched={isDemoUntouched}
              validationError={validationError}
              language={language}
              onFieldChange={handleFieldChange}
              onApplyTemplate={handleApplyTemplate}
              onPasteClipboard={handlePasteClipboard}
              onClear={handleClearActiveInput}
            />
          </section>

          {/* Step 2: Unified Tabbed Customization Card */}
          <section className="bento-card" aria-labelledby="customize-heading">
            <div className="bento-card__header">
              <div className="bento-card__title-group">
                <span className="step-badge mono-label" aria-hidden="true">
                  2
                </span>
                <div>
                  <h2 id="customize-heading" className="bento-card__title">
                    {t("steps.step2")}
                  </h2>
                  <p className="bento-card__subtitle">{t("steps.step2Sub")}</p>
                </div>
              </div>
            </div>

            <div
              className="design-tabs"
              role="tablist"
              aria-label={t("steps.step2")}
            >
              {DESIGN_TABS.map(({ id, Icon }, index) => {
                const isActive = designTab === id;
                const hasDot =
                  (id === "logo" && Boolean(selectedLogo)) ||
                  (id === "frame" && hasFrameOrAdvancedChanges);

                return (
                  <button
                    key={id}
                    ref={(el) => {
                      designTabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    className={`design-tab ${isActive ? "is-active" : ""}`}
                    onClick={() => setDesignTab(id)}
                    onKeyDown={(e) => handleDesignTabKeyDown(e, index)}
                  >
                    <Icon size={15} strokeWidth={1.85} aria-hidden="true" />
                    <span>{t(`designTabs.${id}`)}</span>
                    {hasDot && (
                      <span className="design-tab__dot" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {designTab === "style" && (
              <StyleCustomizer
                options={styleOptions}
                language={language}
                onChange={handleStyleChange}
                onSwapColors={handleSwapColors}
                onApplyPreset={handleApplyPreset}
              />
            )}

            {designTab === "logo" && (
              <LogoStudio
                logoTab={logoTab}
                selectedLogo={selectedLogo}
                logoConfig={logoConfig}
                isLoadingUrl={isLoadingLogoUrl}
                language={language}
                onTabChange={setLogoTab}
                onSelectSticker={handleSelectSticker}
                onRandomSticker={handleRandomSticker}
                onClearLogo={handleClearLogo}
                onUploadFile={handleUploadFile}
                onLoadUrl={handleLoadUrl}
                onLogoConfigChange={handleLogoConfigChange}
              />
            )}

            {designTab === "frame" && (
              <FrameAdvancedPanel
                options={styleOptions}
                hasLogo={Boolean(selectedLogo)}
                language={language}
                onChange={handleStyleChange}
              />
            )}
          </section>
        </div>

        {/* Right 5-col Sticky Live Studio Preview + Conditional History */}
        <aside className="studio-column studio-column--preview">
          <div className="sticky-preview-stack">
            <QRPreviewStage
              cardRef={previewCardRef}
              canvasRef={previewCanvasRef}
              hasValidQr={hasValidQr}
              isRendering={isRendering}
              isExporting={isExporting}
              copiedRecently={copiedRecently}
              payload={payload}
              detectedType={validation.type}
              moduleCount={moduleCount}
              exportSize={styleOptions.exportSize}
              scannability={scannability}
              isInApp={isInApp}
              language={language}
              onChangeExportSize={(val) => handleStyleChange("exportSize", val)}
              onOpenZoom={() => setIsZoomOpen(true)}
              onCopyPayload={handleCopyPayload}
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

      {/* Mobile Sticky Live Preview & Quick Download Dock */}
      <MobilePreviewBar
        visible={!isPreviewInView && !isZoomOpen}
        hasValidQr={hasValidQr}
        renderConfig={liveRenderConfig}
        scannability={scannability}
        language={language}
        onScrollToPreview={handleScrollToPreview}
        onOpenZoom={() => setIsZoomOpen(true)}
        onDownloadPng={handleDownloadPng}
        isExporting={isExporting}
      />

      {/* Accessible Full-size Scan Test Modal */}
      <ScanZoomModal
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        renderConfig={liveRenderConfig}
        payload={payload}
        scannability={scannability}
        language={language}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}
