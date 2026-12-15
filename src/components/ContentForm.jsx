import {
  AlertCircle,
  ClipboardPaste,
  Eye,
  EyeOff,
  Sparkles,
  X,
} from "lucide-react";
import { useState } from "react";
import { MAX_QR_LENGTH } from "../utils/qrValidation";
import { getTranslation } from "../utils/translations";

const PASTE_SUPPORTED_MODES = new Set(["url", "text", "email", "phone", "sms"]);

/* eslint-disable react/prop-types */
export default function ContentForm({
  mode,
  fields,
  payload,
  hasActiveContent,
  isDemoUntouched,
  validationError,
  language,
  onFieldChange,
  onApplyTemplate,
  onPasteClipboard,
  onClear,
}) {
  const [showWifiPassword, setShowWifiPassword] = useState(false);
  const t = (key) => getTranslation(language, key);
  const templates = getTranslation(language, "templates") || [];
  const charCount = payload.length;
  const isOverLimit = charCount > MAX_QR_LENGTH;
  const canPaste = PASTE_SUPPORTED_MODES.has(mode);

  const renderFieldActions = (extraMeta = null) => (
    <div className="input-actions-bar">
      {extraMeta}
      {canPaste && (
        <button
          type="button"
          className="text-action-btn text-action-btn--accent"
          onClick={onPasteClipboard}
          title={t("form.pasteInput")}
        >
          <ClipboardPaste size={13} strokeWidth={2} aria-hidden="true" />
          <span>{t("form.pasteInput")}</span>
        </button>
      )}
      {hasActiveContent && (
        <button
          type="button"
          className="text-action-btn"
          onClick={onClear}
          title={t("form.clearInput")}
        >
          <X size={13} strokeWidth={2} aria-hidden="true" />
          <span>{t("form.clearInput")}</span>
        </button>
      )}
    </div>
  );

  const showDestinationPreview =
    Boolean(payload.trim()) && !validationError && mode !== "text";

  return (
    <div className="content-form">
      {mode === "url" && (
        <div className="field-block">
          <div className="field-label-row">
            <label htmlFor="qr-url-input" className="field-label">
              {t("form.urlLabel")}
            </label>
            {renderFieldActions()}
          </div>
          <input
            id="qr-url-input"
            type="url"
            inputMode="url"
            autoComplete="url"
            className={`studio-input ${validationError ? "is-invalid" : ""}`}
            value={fields.url}
            onFocus={(e) => {
              if (isDemoUntouched) {
                e.target.select();
              }
            }}
            onChange={(e) => onFieldChange("url", e.target.value)}
            placeholder={t("form.urlPlaceholder")}
            aria-describedby="qr-url-hint"
            aria-invalid={Boolean(validationError)}
          />
          <p id="qr-url-hint" className="field-hint">
            {t("form.urlHint")}
          </p>
        </div>
      )}

      {mode === "text" && (
        <div className="field-block">
          <div className="field-label-row">
            <label htmlFor="qr-text-input" className="field-label">
              {t("form.textLabel")}
            </label>
            {renderFieldActions(
              <span
                className={`char-counter mono-label ${
                  isOverLimit ? "is-danger" : ""
                }`}
              >
                {charCount}/{MAX_QR_LENGTH}
              </span>
            )}
          </div>
          <textarea
            id="qr-text-input"
            rows={3}
            className={`studio-textarea ${validationError ? "is-invalid" : ""}`}
            value={fields.text}
            onChange={(e) => onFieldChange("text", e.target.value)}
            placeholder={t("form.textPlaceholder")}
            aria-invalid={Boolean(validationError)}
          />
        </div>
      )}

      {mode === "wifi" && (
        <div className="field-grid">
          <div className="field-block">
            <div className="field-label-row">
              <label htmlFor="wifi-ssid" className="field-label">
                {t("form.wifiSsid")}
              </label>
            </div>
            <input
              id="wifi-ssid"
              type="text"
              className="studio-input"
              value={fields.wifiSsid}
              onChange={(e) => onFieldChange("wifiSsid", e.target.value)}
              placeholder={t("form.wifiSsidPlaceholder")}
            />
          </div>

          <div className="field-block">
            <div className="field-label-row">
              <label htmlFor="wifi-enc" className="field-label">
                {t("form.wifiEncryption")}
              </label>
              {renderFieldActions()}
            </div>
            <select
              id="wifi-enc"
              className="studio-select"
              value={fields.wifiEncryption}
              onChange={(e) => onFieldChange("wifiEncryption", e.target.value)}
            >
              <option value="WPA">{t("form.wifiEncWpa")}</option>
              <option value="WEP">{t("form.wifiEncWep")}</option>
              <option value="nopass">{t("form.wifiEncNone")}</option>
            </select>
          </div>

          {fields.wifiEncryption !== "nopass" && (
            <div className="field-block field-block--full">
              <label htmlFor="wifi-pass" className="field-label">
                {t("form.wifiPassword")}
              </label>
              <div className="input-with-trailing">
                <input
                  id="wifi-pass"
                  type={showWifiPassword ? "text" : "password"}
                  className="studio-input"
                  value={fields.wifiPassword}
                  onChange={(e) =>
                    onFieldChange("wifiPassword", e.target.value)
                  }
                  placeholder={t("form.wifiPasswordPlaceholder")}
                />
                <button
                  type="button"
                  className="input-trailing-btn"
                  onClick={() => setShowWifiPassword((prev) => !prev)}
                  aria-label={
                    showWifiPassword
                      ? t("form.hidePassword")
                      : t("form.showPassword")
                  }
                >
                  {showWifiPassword ? (
                    <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          )}

          <label className="checkbox-row field-block--full">
            <input
              type="checkbox"
              checked={Boolean(fields.wifiHidden)}
              onChange={(e) => onFieldChange("wifiHidden", e.target.checked)}
            />
            <span>{t("form.wifiHidden")}</span>
          </label>
        </div>
      )}

      {mode === "email" && (
        <div className="field-grid">
          <div className="field-block">
            <div className="field-label-row">
              <label htmlFor="email-to" className="field-label">
                {t("form.emailTo")}
              </label>
              {renderFieldActions()}
            </div>
            <input
              id="email-to"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="studio-input"
              value={fields.emailTo}
              onChange={(e) => onFieldChange("emailTo", e.target.value)}
              placeholder={t("form.emailToPlaceholder")}
            />
          </div>

          <div className="field-block">
            <label htmlFor="email-subject" className="field-label">
              {t("form.emailSubject")}
            </label>
            <input
              id="email-subject"
              type="text"
              className="studio-input"
              value={fields.emailSubject}
              onChange={(e) => onFieldChange("emailSubject", e.target.value)}
              placeholder={t("form.emailSubjectPlaceholder")}
            />
          </div>

          <div className="field-block field-block--full">
            <label htmlFor="email-body" className="field-label">
              {t("form.emailBody")}
            </label>
            <textarea
              id="email-body"
              rows={2}
              className="studio-textarea"
              value={fields.emailBody}
              onChange={(e) => onFieldChange("emailBody", e.target.value)}
              placeholder={t("form.emailBodyPlaceholder")}
            />
          </div>
        </div>
      )}

      {mode === "phone" && (
        <div className="field-block">
          <div className="field-label-row">
            <label htmlFor="phone-input" className="field-label">
              {t("form.phoneLabel")}
            </label>
            {renderFieldActions()}
          </div>
          <input
            id="phone-input"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="studio-input"
            value={fields.phoneNumber}
            onChange={(e) => onFieldChange("phoneNumber", e.target.value)}
            placeholder={t("form.phonePlaceholder")}
            aria-describedby="phone-hint"
          />
          <p id="phone-hint" className="field-hint">
            {t("form.phoneHint")}
          </p>
        </div>
      )}

      {mode === "sms" && (
        <div className="field-grid">
          <div className="field-block field-block--full">
            <div className="field-label-row">
              <label htmlFor="sms-num" className="field-label">
                {t("form.smsNumber")}
              </label>
              {renderFieldActions()}
            </div>
            <input
              id="sms-num"
              type="tel"
              inputMode="tel"
              className="studio-input"
              value={fields.smsNumber}
              onChange={(e) => onFieldChange("smsNumber", e.target.value)}
              placeholder={t("form.smsNumberPlaceholder")}
            />
          </div>

          <div className="field-block field-block--full">
            <label htmlFor="sms-msg" className="field-label">
              {t("form.smsMessage")}
            </label>
            <textarea
              id="sms-msg"
              rows={2}
              className="studio-textarea"
              value={fields.smsMessage}
              onChange={(e) => onFieldChange("smsMessage", e.target.value)}
              placeholder={t("form.smsMessagePlaceholder")}
            />
          </div>
        </div>
      )}

      {mode === "geo" && (
        <div className="field-grid">
          <div className="field-block">
            <label htmlFor="geo-lat" className="field-label">
              {t("form.geoLat")}
            </label>
            <input
              id="geo-lat"
              type="text"
              inputMode="decimal"
              className="studio-input mono-input"
              value={fields.geoLat}
              onChange={(e) => onFieldChange("geoLat", e.target.value)}
              placeholder={t("form.geoLatPlaceholder")}
            />
          </div>

          <div className="field-block">
            <div className="field-label-row">
              <label htmlFor="geo-lng" className="field-label">
                {t("form.geoLng")}
              </label>
              {renderFieldActions()}
            </div>
            <input
              id="geo-lng"
              type="text"
              inputMode="decimal"
              className="studio-input mono-input"
              value={fields.geoLng}
              onChange={(e) => onFieldChange("geoLng", e.target.value)}
              placeholder={t("form.geoLngPlaceholder")}
            />
          </div>

          <p className="field-hint field-block--full">{t("form.geoHint")}</p>
        </div>
      )}

      {showDestinationPreview && (
        <div className="destination-preview" title={payload}>
          <span className="destination-preview__label">
            {t("form.destinationPreview")}
          </span>
          <code className="destination-preview__value mono-label">
            {payload}
          </code>
        </div>
      )}

      {validationError && (
        <div className="inline-alert inline-alert--danger" role="alert">
          <AlertCircle size={16} strokeWidth={1.9} aria-hidden="true" />
          <span>{validationError}</span>
        </div>
      )}

      <div className="templates-bar">
        <span className="templates-bar__label">
          <Sparkles size={13} strokeWidth={1.8} aria-hidden="true" />
          {t("form.quickTemplates")}
        </span>
        <div className="templates-bar__chips">
          {templates.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              className="chip-btn"
              onClick={() => onApplyTemplate(tpl)}
            >
              {tpl.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
