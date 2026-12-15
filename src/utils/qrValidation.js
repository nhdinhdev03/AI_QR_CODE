/**
 * QR Content Validation, Payload Builders & Scannability Contrast Analysis
 */

export const MAX_QR_LENGTH = 2000;

export const COLOR_PRESETS = [
  {
    id: "noir",
    nameKey: "presets.noir",
    fg: "#0F172A",
    bg: "#FFFFFF",
    dotStyle: "rounded",
    eyeStyle: "rounded",
  },
  {
    id: "teal",
    nameKey: "presets.teal",
    fg: "#0F766E",
    bg: "#F0FDFA",
    dotStyle: "dots",
    eyeStyle: "circle",
  },
  {
    id: "indigo",
    nameKey: "presets.indigo",
    fg: "#3730A3",
    bg: "#EEF2FF",
    dotStyle: "rounded",
    eyeStyle: "rounded",
  },
  {
    id: "emerald",
    nameKey: "presets.emerald",
    fg: "#065F46",
    bg: "#ECFDF5",
    dotStyle: "dots",
    eyeStyle: "rounded",
  },
  {
    id: "amber",
    nameKey: "presets.amber",
    fg: "#9A3412",
    bg: "#FFF7ED",
    dotStyle: "diamond",
    eyeStyle: "square",
  },
  {
    id: "obsidian",
    nameKey: "presets.obsidian",
    fg: "#F8FAFC",
    bg: "#0F172A",
    dotStyle: "rounded",
    eyeStyle: "circle",
  },
];

/**
 * Normalize 3-digit or 6-digit hex color strings; returns null if invalid.
 */
export const normalizeHex = (value) => {
  if (typeof value !== "string") return null;
  const cleaned = value.trim();
  const shortMatch = /^#([0-9a-fA-F]{3})$/.exec(cleaned);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  const fullMatch = /^#([0-9a-fA-F]{6})$/.exec(cleaned);
  if (fullMatch) {
    return `#${fullMatch[1].toUpperCase()}`;
  }
  return null;
};

const getRelativeLuminance = (hex) => {
  const normalized = normalizeHex(hex);
  if (!normalized) return null;
  const r = parseInt(normalized.slice(1, 3), 16) / 255;
  const g = parseInt(normalized.slice(3, 5), 16) / 255;
  const b = parseInt(normalized.slice(5, 7), 16) / 255;

  const transform = (c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
};

export const getContrastRatio = (fgHex, bgHex) => {
  const l1 = getRelativeLuminance(fgHex);
  const l2 = getRelativeLuminance(bgHex);
  if (l1 === null || l2 === null) return null;
  const brighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (brighter + 0.05) / (darker + 0.05);
};

/**
 * Evaluate QR scannability from contrast ratio, inverted polarity, logo presence & ECC level
 */
export const evaluateScannability = ({
  fgColor,
  bgColor,
  hasLogo,
  errorCorrectionLevel,
}) => {
  const ratio = getContrastRatio(fgColor, bgColor);
  const fgLum = getRelativeLuminance(fgColor);
  const bgLum = getRelativeLuminance(bgColor);

  if (ratio === null) {
    return { status: "warning", ratio: 0, reason: "invalidColor" };
  }

  const isInverted = fgLum !== null && bgLum !== null && fgLum > bgLum;

  if (ratio < 3.0) {
    return { status: "poor", ratio, isInverted, reason: "lowContrast" };
  }

  if (hasLogo && (errorCorrectionLevel === "L" || errorCorrectionLevel === "M")) {
    return { status: "warning", ratio, isInverted, reason: "lowEccWithLogo" };
  }

  if (ratio < 4.5 || isInverted) {
    return {
      status: "warning",
      ratio,
      isInverted,
      reason: isInverted ? "invertedColors" : "moderateContrast",
    };
  }

  return { status: "excellent", ratio, isInverted, reason: "optimal" };
};

// --- Structured Format Detectors ---

export const isValidUrl = (text) => {
  if (!text) return false;
  const trimmed = text.trim();
  try {
    const url = new URL(trimmed);
    if (!["http:", "https:"].includes(url.protocol)) return false;
    if (!url.hostname || url.hostname.length < 3) return false;
    if (url.hostname.startsWith(".") || url.hostname.endsWith(".")) return false;
    if (url.hostname.includes("..")) return false;
    return /^[a-zA-Z0-9.-]+$/.test(url.hostname) && url.hostname.includes(".");
  } catch {
    return /^(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+(\/[^\s]*)?$/i.test(
      trimmed
    );
  }
};

export const isValidEmail = (text) => {
  if (!text) return false;
  const trimmed = text.trim();
  const target = trimmed.toLowerCase().startsWith("mailto:")
    ? trimmed.slice(7).split("?")[0]
    : trimmed;
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(target);
};

export const isValidPhone = (text) => {
  if (!text) return false;
  const trimmed = text.trim();
  const raw = trimmed.toLowerCase().startsWith("tel:")
    ? trimmed.slice(4)
    : trimmed;
  // Forgiving format: strip spaces, dots, hyphens, parentheses
  const cleaned = raw.replace(/[\s.()-]/g, "");
  if (!/^\+?\d{7,15}$/.test(cleaned)) return false;
  // Reject obvious fake repeated sequences like 0000000 or 11111111
  if (/^(\+?)(\d)\2{6,}$/.test(cleaned)) return false;
  return true;
};

export const isValidSms = (text) => {
  if (!text) return false;
  return /^sms:\+?\d{7,15}(:.*)?$/i.test(text.trim());
};

export const isValidWifi = (text) => {
  if (!text) return false;
  return /^WIFI:T:(WPA|WPA2|WEP|nopass|);S:[^;]+;P:[^;]*;(H:(true|false);)?;$/i.test(
    text.trim()
  );
};

export const isValidGeo = (text) => {
  if (!text) return false;
  const match = /^geo:([-+]?\d+(?:\.\d+)?),([-+]?\d+(?:\.\d+)?)$/i.exec(
    text.trim()
  );
  if (!match) return false;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
};

export const detectContentType = (text) => {
  const trimmed = text?.trim() || "";
  if (!trimmed) return "empty";
  if (isValidWifi(trimmed)) return "wifi";
  if (isValidGeo(trimmed)) return "geo";
  if (isValidSms(trimmed)) return "sms";
  if (isValidEmail(trimmed)) return "email";
  if (isValidPhone(trimmed)) return "phone";
  if (isValidUrl(trimmed)) return "url";
  return "text";
};

export const validateQrPayload = (text) => {
  const trimmed = text?.trim() || "";
  if (!trimmed) {
    return { isValid: false, type: "empty", errorKey: "errors.emptyContent" };
  }
  if (trimmed.length > MAX_QR_LENGTH) {
    return {
      isValid: false,
      type: "tooLong",
      errorKey: "errors.contentTooLong",
    };
  }
  const type = detectContentType(trimmed);
  return { isValid: true, type, errorKey: null };
};

// --- Structured Payload Builders ---

const escapeWifiField = (val) =>
  (val || "").replace(/([\\;,:"])/g, "\\$1");

export const buildStructuredPayload = (mode, fields) => {
  switch (mode) {
    case "url": {
      const raw = (fields.url || "").trim();
      if (!raw) return "";
      if (/^https?:\/\//i.test(raw)) return raw;
      return `https://${raw}`;
    }
    case "text":
      return fields.text || "";
    case "wifi": {
      const ssid = (fields.wifiSsid || "").trim();
      if (!ssid) return "";
      const enc = fields.wifiEncryption || "WPA";
      const pass = enc === "nopass" ? "" : fields.wifiPassword || "";
      const hidden = fields.wifiHidden ? "H:true;" : "";
      return `WIFI:T:${enc};S:${escapeWifiField(ssid)};P:${escapeWifiField(
        pass
      )};${hidden};`;
    }
    case "email": {
      const to = (fields.emailTo || "").trim();
      if (!to) return "";
      const params = new URLSearchParams();
      if (fields.emailSubject?.trim())
        params.set("subject", fields.emailSubject.trim());
      if (fields.emailBody?.trim()) params.set("body", fields.emailBody.trim());
      const query = params.toString();
      return query ? `mailto:${to}?${query}` : `mailto:${to}`;
    }
    case "phone": {
      const num = (fields.phoneNumber || "").trim().replace(/[\s.()-]/g, "");
      if (!num) return "";
      return `tel:${num}`;
    }
    case "sms": {
      const num = (fields.smsNumber || "").trim().replace(/[\s.()-]/g, "");
      if (!num) return "";
      const msg = (fields.smsMessage || "").trim();
      return msg ? `sms:${num}:${msg}` : `sms:${num}`;
    }
    case "geo": {
      const lat = (fields.geoLat || "").trim();
      const lng = (fields.geoLng || "").trim();
      if (!lat || !lng) return "";
      return `geo:${lat},${lng}`;
    }
    default:
      return "";
  }
};

export const hasActiveModeContent = (mode, fields) => {
  if (!fields) return false;
  switch (mode) {
    case "url":
      return Boolean(fields.url?.trim());
    case "text":
      return Boolean(fields.text?.trim());
    case "wifi":
      return Boolean(
        fields.wifiSsid?.trim() ||
          fields.wifiPassword?.trim() ||
          fields.wifiHidden
      );
    case "email":
      return Boolean(
        fields.emailTo?.trim() ||
          fields.emailSubject?.trim() ||
          fields.emailBody?.trim()
      );
    case "phone":
      return Boolean(fields.phoneNumber?.trim());
    case "sms":
      return Boolean(fields.smsNumber?.trim() || fields.smsMessage?.trim());
    case "geo":
      return Boolean(fields.geoLat?.trim() || fields.geoLng?.trim());
    default:
      return false;
  }
};

export const clearModeFields = (mode, fields) => {
  switch (mode) {
    case "url":
      return { ...fields, url: "" };
    case "text":
      return { ...fields, text: "" };
    case "wifi":
      return {
        ...fields,
        wifiSsid: "",
        wifiPassword: "",
        wifiHidden: false,
      };
    case "email":
      return {
        ...fields,
        emailTo: "",
        emailSubject: "",
        emailBody: "",
      };
    case "phone":
      return { ...fields, phoneNumber: "" };
    case "sms":
      return { ...fields, smsNumber: "", smsMessage: "" };
    case "geo":
      return { ...fields, geoLat: "", geoLng: "" };
    default:
      return fields;
  }
};
