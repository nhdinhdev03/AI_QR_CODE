/**
 * Client-side Image Loader (File Upload + Safe URL Fetch) & In-App Browser Helper
 */

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
const URL_TIMEOUT_MS = 8000;

export const detectInAppBrowser = () => {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent.toLowerCase();
  return (
    ua.includes("wv") ||
    ua.includes("fbav") ||
    ua.includes("fban") ||
    ua.includes("fbios") ||
    ua.includes("instagram") ||
    ua.includes("line") ||
    ua.includes("micromessenger") ||
    ua.includes("tiktok") ||
    ua.includes("zalo") ||
    ua.includes("messenger") ||
    ua.includes("momo") ||
    ua.includes("vnpay")
  );
};

export const readUploadedImageFile = (file) =>
  new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("errors.invalidImageFile"));
      return;
    }
    if (!file.type || !file.type.startsWith("image/")) {
      reject(new Error("errors.invalidImageFile"));
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error("errors.imageTooLarge"));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        id: `upload-${Date.now()}`,
        src: reader.result,
        name: file.name.replace(/\.[^.]+$/, "").slice(0, 24) || "Custom Logo",
        sourceType: "upload",
      });
    };
    reader.onerror = () => reject(new Error("errors.imageLoadFailed"));
    reader.readAsDataURL(file);
  });

export const isLikelyImageUrl = (rawUrl) => {
  try {
    const parsed = new URL(rawUrl.trim());
    return ["http:", "https:"].includes(parsed.protocol) && Boolean(parsed.hostname);
  } catch {
    return false;
  }
};

const loadDirectCanvasImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timer = setTimeout(() => reject(new Error("timeout")), URL_TIMEOUT_MS);

    img.onload = () => {
      clearTimeout(timer);
      try {
        const maxDim = 512;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        reject(new Error("cors"));
      }
    };

    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error("load_failed"));
    };

    img.src = url;
  });

const fetchWithTimeout = async (url) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), URL_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error("fetch_failed");
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) {
      throw new Error("not_image");
    }
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("reader_failed"));
      reader.readAsDataURL(blob);
    });
  } finally {
    clearTimeout(timer);
  }
};

export const loadImageFromExternalUrl = async (rawUrl) => {
  const trimmed = rawUrl.trim();
  if (!isLikelyImageUrl(trimmed)) {
    throw new Error("errors.invalidImageUrl");
  }

  try {
    const dataUrl = await loadDirectCanvasImage(trimmed);
    return {
      id: `url-${Date.now()}`,
      src: dataUrl,
      name: new URL(trimmed).hostname.replace(/^www\./, "").slice(0, 24),
      sourceType: "url",
      originalUrl: trimmed,
    };
  } catch {
    // Fallback via CORS proxy with strict MIME verification & timeout
    try {
      const proxiedUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
        trimmed
      )}`;
      const dataUrl = await fetchWithTimeout(proxiedUrl);
      return {
        id: `url-${Date.now()}`,
        src: dataUrl,
        name: new URL(trimmed).hostname.replace(/^www\./, "").slice(0, 24),
        sourceType: "url",
        originalUrl: trimmed,
      };
    } catch (err) {
      if (err?.message === "not_image") {
        throw new Error("errors.invalidImageUrl");
      }
      throw new Error("errors.corsError");
    }
  }
};
