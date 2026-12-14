const HISTORY_KEY = "ai_qr_studio_history_v1";
const MAX_ITEMS = 8;

export const loadQrHistory = () => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ITEMS) : [];
  } catch {
    return [];
  }
};

export const saveQrHistoryEntry = (entry) => {
  try {
    const current = loadQrHistory();
    const deduped = current.filter(
      (item) =>
        !(
          item.payload === entry.payload &&
          item.fgColor === entry.fgColor &&
          item.bgColor === entry.bgColor &&
          item.dotStyle === entry.dotStyle
        )
    );
    const next = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
        ...entry,
      },
      ...deduped,
    ].slice(0, MAX_ITEMS);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
};

export const removeQrHistoryEntry = (id) => {
  try {
    const next = loadQrHistory().filter((item) => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    return next;
  } catch {
    return [];
  }
};

export const clearQrHistory = () => {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
};
