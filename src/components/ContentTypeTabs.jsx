import {
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Type,
  Wifi,
} from "lucide-react";
import { useRef } from "react";
import { getTranslation } from "../utils/translations";

const TAB_ITEMS = [
  { id: "url", Icon: Link2 },
  { id: "text", Icon: Type },
  { id: "wifi", Icon: Wifi },
  { id: "email", Icon: Mail },
  { id: "phone", Icon: Phone },
  { id: "sms", Icon: MessageSquare },
  { id: "geo", Icon: MapPin },
];

// eslint-disable-next-line react/prop-types
export default function ContentTypeTabs({ activeMode, onChange, language }) {
  const tabRefs = useRef([]);

  const handleKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TAB_ITEMS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TAB_ITEMS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextItem = TAB_ITEMS[nextIndex];
      onChange(nextItem.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      className="type-tabs"
      role="tablist"
      aria-label={getTranslation(language, "steps.step1")}
    >
      {TAB_ITEMS.map(({ id, Icon }, index) => {
        const isActive = activeMode === id;
        return (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            className={`type-tab ${isActive ? "is-active" : ""}`}
            onClick={() => onChange(id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>{getTranslation(language, `tabs.${id}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
