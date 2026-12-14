import {
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Type,
  Wifi,
} from "lucide-react";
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
  return (
    <div
      className="type-tabs"
      role="tablist"
      aria-label={getTranslation(language, "sections.contentTitle")}
    >
      {TAB_ITEMS.map(({ id, Icon }) => {
        const isActive = activeMode === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`type-tab ${isActive ? "is-active" : ""}`}
            onClick={() => onChange(id)}
          >
            <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>{getTranslation(language, `tabs.${id}`)}</span>
          </button>
        );
      })}
    </div>
  );
}
