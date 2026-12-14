import { Clock, RotateCcw, Trash2 } from "lucide-react";
import { getTranslation } from "../utils/translations";

/* eslint-disable react/prop-types */
export default function RecentHistory({
  items,
  language,
  onRestore,
  onRemove,
  onClearAll,
}) {
  const t = (key) => getTranslation(language, key);

  return (
    <section className="bento-card history-card" aria-labelledby="history-heading">
      <div className="bento-card__header bento-card__header--compact">
        <div className="bento-card__title-group">
          <Clock size={16} strokeWidth={1.85} aria-hidden="true" />
          <h2 id="history-heading" className="bento-card__title">
            {t("sections.historyTitle")}
          </h2>
          {items.length > 0 && (
            <span className="count-badge mono-label">{items.length}</span>
          )}
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="text-action-btn"
            onClick={onClearAll}
          >
            <Trash2 size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{t("history.clearAll")}</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p className="history-empty">{t("sections.historyEmpty")}</p>
      ) : (
        <ul className="history-list">
          {items.map((item) => (
            <li key={item.id} className="history-item">
              <button
                type="button"
                className="history-item__main"
                onClick={() => onRestore(item)}
                title={item.payload}
              >
                <span
                  className="history-swatch"
                  style={{
                    backgroundColor: item.bgColor,
                    borderColor: item.fgColor,
                  }}
                  aria-hidden="true"
                >
                  <span
                    className="history-swatch__dot"
                    style={{ backgroundColor: item.fgColor }}
                  />
                </span>
                <span className="history-item__meta">
                  <span className="history-item__payload">{item.payload}</span>
                  <span className="history-item__sub mono-label">
                    {t(`tabs.${item.mode || "text"}`)} · {item.dotStyle} ·{" "}
                    {item.errorCorrectionLevel}
                  </span>
                </span>
                <RotateCcw
                  size={14}
                  strokeWidth={1.8}
                  className="history-item__restore-icon"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                className="history-item__delete"
                onClick={() => onRemove(item.id)}
                aria-label={t("history.delete")}
                title={t("history.delete")}
              >
                <Trash2 size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
