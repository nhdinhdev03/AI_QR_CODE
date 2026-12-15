/**
 * Bilingual Translation Dictionary (English & Vietnamese)
 * Clean, emoji-free, semantic copy for AI QR Studio
 */

export const translations = {
  en: {
    brand: {
      name: "QR Studio",
      badge: "Pro Max",
      tagline:
        "Precision QR code workspace with vector export and live scannability checks.",
      skipToMain: "Skip to workspace",
    },
    header: {
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      switchLanguage: "Switch language",
      localOnly: "100% Client-side",
    },
    steps: {
      step1: "Content & Payload",
      step1Sub: "Pick a format or paste right in — preview updates live.",
      step2: "Customize Design",
      step2Sub: "Style colors, patterns, logos, and scan captions in one place.",
    },
    designTabs: {
      style: "Colors & Shapes",
      logo: "Logo & Stickers",
      frame: "Frame & Advanced",
    },
    tabs: {
      url: "URL",
      text: "Text",
      wifi: "WiFi",
      email: "Email",
      phone: "Phone",
      sms: "SMS",
      geo: "Location",
    },
    sections: {
      contentTitle: "Content & Payload",
      contentSubtitle: "Choose a format or paste any data — QR updates live.",
      designTitle: "Appearance & Geometry",
      designSubtitle: "Fine-tune colors, module pattern, finder eyes, and frame.",
      logoTitle: "Center Logo & Stickers",
      logoSubtitle: "Embed a local brand mark, image URL, or built-in sticker.",
      previewTitle: "Live Studio Preview",
      historyTitle: "Recent Exports",
      historyEmpty:
        "Downloaded or saved QR codes will appear here for one-click reuse.",
    },
    form: {
      urlLabel: "Destination URL",
      urlPlaceholder: "https://your-domain.com",
      urlHint: "Protocol https:// is added automatically when omitted.",
      textLabel: "Text or Custom Payload",
      textPlaceholder: "Enter text, link, note, or custom QR payload...",
      wifiSsid: "Network Name (SSID)",
      wifiSsidPlaceholder: "Studio_5G",
      wifiPassword: "Password",
      wifiPasswordPlaceholder: "Enter WiFi password",
      wifiEncryption: "Security",
      wifiHidden: "Hidden network",
      wifiEncWpa: "WPA / WPA2 / WPA3",
      wifiEncWep: "WEP",
      wifiEncNone: "Open (No password)",
      emailTo: "Recipient Email",
      emailToPlaceholder: "hello@studio.com",
      emailSubject: "Subject (optional)",
      emailSubjectPlaceholder: "Project inquiry",
      emailBody: "Message (optional)",
      emailBodyPlaceholder: "Hi team, I scanned your QR code...",
      phoneLabel: "Phone Number",
      phonePlaceholder: "+1 415 555 0192",
      phoneHint: "Include country code for international scanning.",
      smsNumber: "Recipient Number",
      smsNumberPlaceholder: "+1 415 555 0192",
      smsMessage: "Prefilled Message (optional)",
      smsMessagePlaceholder: "Hello! Reaching out via QR.",
      geoLat: "Latitude",
      geoLatPlaceholder: "37.7749",
      geoLng: "Longitude",
      geoLngPlaceholder: "-122.4194",
      geoHint: "Decimal coordinates, e.g. 21.0285, 105.8542",
      quickTemplates: "Quick templates",
      pasteInput: "Paste",
      clearInput: "Clear",
      destinationPreview: "Encoded payload",
      characters: "chars",
      showPassword: "Show password",
      hidePassword: "Hide password",
    },
    templates: [
      {
        id: "tpl-web",
        label: "Website",
        mode: "url",
        fields: { url: "https://example.com" },
      },
      {
        id: "tpl-wifi",
        label: "Guest WiFi",
        mode: "wifi",
        fields: {
          wifiSsid: "Studio_Guest",
          wifiPassword: "welcome2026",
          wifiEncryption: "WPA",
          wifiHidden: false,
        },
      },
      {
        id: "tpl-email",
        label: "Contact Email",
        mode: "email",
        fields: {
          emailTo: "hello@example.com",
          emailSubject: "Hello from QR",
          emailBody: "",
        },
      },
      {
        id: "tpl-phone",
        label: "Call Hotline",
        mode: "phone",
        fields: { phoneNumber: "+14155550192" },
      },
      {
        id: "tpl-sms",
        label: "Quick SMS",
        mode: "sms",
        fields: { smsNumber: "+14155550192", smsMessage: "Hi there!" },
      },
      {
        id: "tpl-geo",
        label: "San Francisco",
        mode: "geo",
        fields: { geoLat: "37.7749", geoLng: "-122.4194" },
      },
    ],
    presets: {
      label: "Quick themes",
      noir: "Swiss Noir",
      teal: "Studio Teal",
      indigo: "Deep Indigo",
      emerald: "Forest Pine",
      amber: "Warm Terracotta",
      obsidian: "Obsidian Dark",
    },
    framePresets: [
      "SCAN ME",
      "VISIT WEBSITE",
      "FREE WIFI",
      "VIEW MENU",
      "CONTACT US",
      "PAY HERE",
    ],
    style: {
      foreground: "Foreground",
      background: "Background",
      swapColors: "Swap colors",
      dotStyle: "Module Pattern",
      dots: {
        square: "Classic",
        rounded: "Rounded",
        dots: "Dots",
        diamond: "Diamond",
      },
      eyeStyle: "Corner Eyes",
      eyes: {
        square: "Sharp",
        rounded: "Rounded",
        circle: "Circular",
      },
      errorCorrection: "Error Correction",
      eccHint: "Level H (30%) is recommended when embedding a center logo.",
      eccAutoTip: "Boost to High (H) for safe logo scanning",
      eccLevels: {
        L: { code: "L", label: "7%", desc: "Basic" },
        M: { code: "M", label: "15%", desc: "Standard" },
        Q: { code: "Q", label: "25%", desc: "High" },
        H: { code: "H", label: "30%", desc: "Best for Logo" },
      },
      quietZone: "Quiet Zone Margin",
      exportResolution: "Export Resolution",
      frameToggle: "Bottom Caption Frame",
      framePlaceholder: "SCAN ME",
      frameHint:
        "Adds a crisp high-contrast pill caption to exported PNG & SVG.",
      framePresetsLabel: "Quick captions",
    },
    exportScales: {
      s512: "512px · Web",
      s1024: "1024px · HD",
      s2048: "2048px · Print",
    },
    logo: {
      tabs: {
        gallery: "Stickers",
        upload: "Upload",
        url: "Image URL",
      },
      random: "Randomize",
      clearLogo: "Remove logo",
      showAll: "Show all 31 stickers",
      showLess: "Show fewer",
      uploadPrompt: "Drop an image here or click to browse",
      uploadHint: "PNG, JPG, WebP, or SVG up to 5 MB. Processed locally.",
      urlPlaceholder: "https://example.com/logo.png",
      urlLoad: "Load",
      urlLoading: "Loading...",
      urlHint:
        "Direct image links work best; CORS fallback is attempted automatically.",
      sizeLabel: "Logo Scale",
      shapeLabel: "Mask Shape",
      shapeCircle: "Circle",
      shapeRounded: "Rounded Square",
      haloLabel: "Clean Quiet Halo",
      haloHint: "Clears dots behind the logo for reliable scanning.",
      activeBadge: "Active logo",
    },
    preview: {
      emptyTitle: "Ready to generate",
      emptyBody:
        "Enter a URL, WiFi network, or text on the left to preview your QR code live.",
      downloadPng: "Download PNG",
      downloadSvg: "Export SVG",
      copyImage: "Copy Image",
      copied: "Copied",
      saveSnapshot: "Save to History",
      resetAll: "Reset Studio",
      detectedType: "Type",
      contrast: "Contrast",
      matrix: "Matrix",
      zoomScan: "Test Scan",
      zoomTitle: "Scan Test Preview",
      zoomHint:
        "Point your phone camera at the screen to test before sharing or printing.",
      closeZoom: "Close preview",
      openLink: "Test link",
      copyPayload: "Copy text",
      mobileViewFull: "Options & Export",
      scannability: {
        excellent: "Scan Ready",
        warning: "Check Scan",
        poor: "Low Contrast",
        reasons: {
          optimal: "High foreground contrast — reliable across mobile cameras.",
          lowContrast:
            "Contrast is below 3:1. Darken the foreground or lighten the background.",
          moderateContrast:
            "Contrast is moderate (under 4.5:1). Consider higher contrast for print.",
          invertedColors:
            "Light-on-dark QR codes may fail on older scanners.",
          lowEccWithLogo:
            "A center logo is active with low error correction. Switch to Q or H.",
          invalidColor: "Enter a valid 6-digit hex color code.",
        },
      },
      inAppTitle: "In-app browser detected",
      inAppBody:
        "Some social apps restrict file downloads. Open in Safari or Chrome for full export support.",
      openBrowser: "Open in Browser",
      copyPageLink: "Copy App Link",
    },
    history: {
      restore: "Restore",
      delete: "Remove",
      clearAll: "Clear all",
      expand: "Expand history",
      collapse: "Collapse history",
    },
    toasts: {
      downloadedPng: "High-resolution PNG downloaded.",
      downloadedSvg: "Scalable SVG exported.",
      copiedImage: "QR image copied to clipboard.",
      copiedLink: "App link copied to clipboard.",
      copiedPayload: "QR text copied.",
      pastedClipboard: "Pasted from clipboard.",
      savedHistory: "Saved to recent history.",
      restoredHistory: "Restored QR preset from history.",
      logoUploaded: "Custom logo loaded locally.",
      logoUrlLoaded: "Image loaded from URL.",
      logoRandomized: "Random sticker applied.",
      logoRemoved: "Center logo removed.",
      studioReset: "Studio reset to defaults.",
      eccUpgraded: "Error correction boosted to High (H) for logo safety.",
    },
    errors: {
      emptyContent: "Enter content to generate a QR code.",
      contentTooLong: "Payload exceeds the 2,000-character limit.",
      invalidImageFile:
        "Please choose a valid image file (PNG, JPG, WebP, SVG).",
      imageTooLarge: "Image must be 5 MB or smaller.",
      invalidImageUrl: "Enter a valid http:// or https:// image URL.",
      imageLoadFailed: "Unable to load that image file.",
      corsError:
        "Image host blocked cross-origin access. Try downloading and uploading it locally.",
      copyFailed: "Clipboard image copy is not supported in this browser.",
      pasteDenied:
        "Clipboard access blocked — press Ctrl+V / Cmd+V to paste.",
      exportFailed: "Unable to export QR code. Please try again.",
    },
  },

  vi: {
    brand: {
      name: "QR Studio",
      badge: "Pro Max",
      tagline:
        "Không gian tạo mã QR chuẩn thiết kế với xuất vector SVG và kiểm tra độ dễ quét trực tiếp.",
      skipToMain: "Chuyển đến không gian làm việc",
    },
    header: {
      switchToLight: "Chuyển sang giao diện sáng",
      switchToDark: "Chuyển sang giao diện tối",
      switchLanguage: "Chuyển đổi ngôn ngữ",
      localOnly: "Xử lý 100% tại trình duyệt",
    },
    steps: {
      step1: "Nội dung mã QR",
      step1Sub: "Chọn định dạng hoặc dán trực tiếp — mã QR cập nhật tức thì.",
      step2: "Tùy chỉnh thiết kế",
      step2Sub: "Chọn nhanh màu sắc, kiểu chấm, logo giữa và khung chú thích.",
    },
    designTabs: {
      style: "Màu & Kiểu dáng",
      logo: "Logo & Sticker",
      frame: "Khung & Nâng cao",
    },
    tabs: {
      url: "Liên kết",
      text: "Văn bản",
      wifi: "WiFi",
      email: "Email",
      phone: "Điện thoại",
      sms: "SMS",
      geo: "Tọa độ",
    },
    sections: {
      contentTitle: "Nội dung & Dữ liệu",
      contentSubtitle: "Chọn định dạng hoặc dán dữ liệu — mã QR cập nhật tức thì.",
      designTitle: "Giao diện & Hình học",
      designSubtitle: "Tùy biến bảng màu, kiểu chấm, mắt định vị và khung chú thích.",
      logoTitle: "Logo Giữa & Sticker",
      logoSubtitle: "Nhúng logo thương hiệu, ảnh từ URL hoặc bộ sticker có sẵn.",
      previewTitle: "Xem trước trực tiếp",
      historyTitle: "Lịch sử gần đây",
      historyEmpty:
        "Các mã QR bạn đã tải xuống hoặc lưu sẽ hiển thị tại đây để dùng lại nhanh.",
    },
    form: {
      urlLabel: "Đường dẫn đích (URL)",
      urlPlaceholder: "https://ten-mien-cua-ban.vn",
      urlHint: "Tự động thêm tiền tố https:// nếu bạn chưa nhập.",
      textLabel: "Văn bản hoặc dữ liệu tùy chỉnh",
      textPlaceholder: "Nhập văn bản, liên kết, ghi chú hoặc dữ liệu QR...",
      wifiSsid: "Tên mạng WiFi (SSID)",
      wifiSsidPlaceholder: "Studio_5G",
      wifiPassword: "Mật khẩu",
      wifiPasswordPlaceholder: "Nhập mật khẩu WiFi",
      wifiEncryption: "Chuẩn bảo mật",
      wifiHidden: "Mạng ẩn (Hidden SSID)",
      wifiEncWpa: "WPA / WPA2 / WPA3",
      wifiEncWep: "WEP",
      wifiEncNone: "Mở (Không mật khẩu)",
      emailTo: "Email người nhận",
      emailToPlaceholder: "lienhe@studio.vn",
      emailSubject: "Tiêu đề (tùy chọn)",
      emailSubjectPlaceholder: "Liên hệ hợp tác",
      emailBody: "Nội dung thư (tùy chọn)",
      emailBodyPlaceholder: "Xin chào, tôi đã quét mã QR của bạn...",
      phoneLabel: "Số điện thoại",
      phonePlaceholder: "+84 987 654 321",
      phoneHint: "Nên kèm mã quốc gia (+84) để quét chính xác mọi nơi.",
      smsNumber: "Số nhận tin nhắn",
      smsNumberPlaceholder: "+84 987 654 321",
      smsMessage: "Tin nhắn soạn sẵn (tùy chọn)",
      smsMessagePlaceholder: "Xin chào! Tôi liên hệ qua mã QR.",
      geoLat: "Vĩ độ (Latitude)",
      geoLatPlaceholder: "21.0285",
      geoLng: "Kinh độ (Longitude)",
      geoLngPlaceholder: "105.8542",
      geoHint: "Tọa độ thập phân, ví dụ: 21.0285, 105.8542",
      quickTemplates: "Mẫu điền nhanh",
      pasteInput: "Dán",
      clearInput: "Xóa",
      destinationPreview: "Dữ liệu mã hóa",
      characters: "ký tự",
      showPassword: "Hiện mật khẩu",
      hidePassword: "Ẩn mật khẩu",
    },
    templates: [
      {
        id: "tpl-web",
        label: "Website",
        mode: "url",
        fields: { url: "https://example.com" },
      },
      {
        id: "tpl-wifi",
        label: "WiFi Khách",
        mode: "wifi",
        fields: {
          wifiSsid: "Studio_Khach",
          wifiPassword: "welcome2026",
          wifiEncryption: "WPA",
          wifiHidden: false,
        },
      },
      {
        id: "tpl-email",
        label: "Email liên hệ",
        mode: "email",
        fields: {
          emailTo: "hello@example.com",
          emailSubject: "Liên hệ từ mã QR",
          emailBody: "",
        },
      },
      {
        id: "tpl-phone",
        label: "Gọi Hotline",
        mode: "phone",
        fields: { phoneNumber: "+84987654321" },
      },
      {
        id: "tpl-sms",
        label: "Nhắn SMS",
        mode: "sms",
        fields: { smsNumber: "+84987654321", smsMessage: "Xin chào!" },
      },
      {
        id: "tpl-geo",
        label: "Hà Nội",
        mode: "geo",
        fields: { geoLat: "21.0285", geoLng: "105.8542" },
      },
    ],
    presets: {
      label: "Phong cách thiết kế nhanh",
      noir: "Swiss Đen Trắng",
      teal: "Ngọc Lam Studio",
      indigo: "Chàm Sâu",
      emerald: "Lục Bảo",
      amber: "Đất Nung Ấm",
      obsidian: "Đêm Obsidian",
    },
    framePresets: [
      "QUÉT MÃ NGAY",
      "TRUY CẬP WEB",
      "WIFI MIỄN PHÍ",
      "XEM MENU",
      "LIÊN HỆ NGAY",
      "THANH TOÁN",
    ],
    style: {
      foreground: "Màu mã QR",
      background: "Màu nền",
      swapColors: "Đảo màu",
      dotStyle: "Kiểu chấm dữ liệu",
      dots: {
        square: "Vuông chuẩn",
        rounded: "Bo góc",
        dots: "Chấm tròn",
        diamond: "Kim cương",
      },
      eyeStyle: "Kiểu mắt định vị",
      eyes: {
        square: "Vuông sắc",
        rounded: "Bo mềm",
        circle: "Hình tròn",
      },
      errorCorrection: "Mức độ sửa lỗi (ECC)",
      eccHint: "Khuyên dùng mức H (30%) khi chèn logo ở giữa mã QR.",
      eccAutoTip: "Nâng lên mức Cao (H) để quét an toàn với logo",
      eccLevels: {
        L: { code: "L", label: "7%", desc: "Cơ bản" },
        M: { code: "M", label: "15%", desc: "Tiêu chuẩn" },
        Q: { code: "Q", label: "25%", desc: "Cao" },
        H: { code: "H", label: "30%", desc: "Tối ưu Logo" },
      },
      quietZone: "Vùng đệm biên (Margin)",
      exportResolution: "Độ phân giải tải xuống",
      frameToggle: "Khung nhãn phía dưới",
      framePlaceholder: "QUÉT MÃ NGAY",
      frameHint:
        "Thêm nhãn nhận diện tương phản cao vào cả file PNG và SVG.",
      framePresetsLabel: "Nhãn gợi ý nhanh",
    },
    exportScales: {
      s512: "512px · Web",
      s1024: "1024px · HD",
      s2048: "2048px · In ấn",
    },
    logo: {
      tabs: {
        gallery: "Kho Sticker",
        upload: "Tải ảnh lên",
        url: "Từ URL",
      },
      random: "Chọn ngẫu nhiên",
      clearLogo: "Gỡ logo",
      showAll: "Xem tất cả 31 sticker",
      showLess: "Thu gọn",
      uploadPrompt: "Kéo thả ảnh vào đây hoặc nhấn để chọn tệp",
      uploadHint:
        "Hỗ trợ PNG, JPG, WebP, SVG tối đa 5 MB. Xử lý trực tiếp trên máy.",
      urlPlaceholder: "https://example.com/logo.png",
      urlLoad: "Tải ảnh",
      urlLoading: "Đang tải...",
      urlHint:
        "Liên kết ảnh trực tiếp hoạt động tốt nhất; tự động thử proxy CORS nếu cần.",
      sizeLabel: "Tỉ lệ kích thước logo",
      shapeLabel: "Khung cắt logo",
      shapeCircle: "Hình tròn",
      shapeRounded: "Bo góc vuông",
      haloLabel: "Vùng đệm nền sạch",
      haloHint:
        "Xóa các chấm phía sau logo để camera nhận diện chính xác hơn.",
      activeBadge: "Đang gắn logo",
    },
    preview: {
      emptyTitle: "Sẵn sàng tạo mã",
      emptyBody:
        "Nhập liên kết, WiFi hoặc văn bản ở cột bên trái để xem trước mã QR trực tiếp.",
      downloadPng: "Tải ảnh PNG",
      downloadSvg: "Xuất vector SVG",
      copyImage: "Sao chép ảnh",
      copied: "Đã chép",
      saveSnapshot: "Lưu lịch sử",
      resetAll: "Đặt lại mặc định",
      detectedType: "Định dạng",
      contrast: "Tương phản",
      matrix: "Ma trận",
      zoomScan: "Quét thử",
      zoomTitle: "Phóng to kiểm tra quét",
      zoomHint:
        "Đưa camera điện thoại lên màn hình để quét thử trước khi chia sẻ hoặc in ấn.",
      closeZoom: "Đóng xem thử",
      openLink: "Mở thử",
      copyPayload: "Chép nội dung",
      mobileViewFull: "Xem đầy đủ",
      scannability: {
        excellent: "Quét cực tốt",
        warning: "Cần lưu ý",
        poor: "Tương phản thấp",
        reasons: {
          optimal:
            "Độ tương phản chuẩn cao — camera điện thoại quét tức thì.",
          lowContrast:
            "Độ tương phản dưới 3:1. Hãy chọn màu mã đậm hơn hoặc nền sáng hơn.",
          moderateContrast:
            "Độ tương phản trung bình (< 4.5:1). Nên tăng tương phản nếu dùng để in ấn.",
          invertedColors:
            "Mã sáng trên nền tối có thể khó quét trên một số thiết bị cũ.",
          lowEccWithLogo:
            "Đang chèn logo nhưng mức sửa lỗi thấp. Hãy chuyển sang mức Q hoặc H.",
          invalidColor: "Vui lòng nhập mã màu hex 6 ký tự hợp lệ.",
        },
      },
      inAppTitle: "Phát hiện trình duyệt trong ứng dụng",
      inAppBody:
        "Một số ứng dụng hạn chế tải tệp trực tiếp. Hãy mở bằng Safari hoặc Chrome để xuất ảnh mượt nhất.",
      openBrowser: "Mở bằng trình duyệt",
      copyPageLink: "Sao chép link trang",
    },
    history: {
      restore: "Khôi phục",
      delete: "Xóa",
      clearAll: "Xóa tất cả",
      expand: "Mở rộng lịch sử",
      collapse: "Thu gọn lịch sử",
    },
    toasts: {
      downloadedPng: "Đã tải xuống ảnh PNG chất lượng cao.",
      downloadedSvg: "Đã xuất tệp vector SVG thành công.",
      copiedImage: "Đã sao chép ảnh mã QR vào bộ nhớ tạm.",
      copiedLink: "Đã sao chép đường dẫn ứng dụng.",
      copiedPayload: "Đã sao chép nội dung mã QR.",
      pastedClipboard: "Đã dán từ bộ nhớ tạm.",
      savedHistory: "Đã lưu mã QR vào lịch sử gần đây.",
      restoredHistory: "Đã khôi phục cấu hình QR từ lịch sử.",
      logoUploaded: "Đã tải logo từ máy của bạn.",
      logoUrlLoaded: "Đã nạp hình ảnh từ URL thành công.",
      logoRandomized: "Đã áp dụng sticker ngẫu nhiên.",
      logoRemoved: "Đã gỡ logo ở giữa mã QR.",
      studioReset: "Đã đặt lại không gian làm việc về mặc định.",
      eccUpgraded:
        "Đã nâng mức sửa lỗi lên Cao (H) để bảo vệ khả năng quét.",
    },
    errors: {
      emptyContent: "Vui lòng nhập nội dung để tạo mã QR.",
      contentTooLong: "Nội dung vượt quá giới hạn tối đa 2.000 ký tự.",
      invalidImageFile:
        "Vui lòng chọn đúng tệp hình ảnh (PNG, JPG, WebP, SVG).",
      imageTooLarge: "Dung lượng ảnh tối đa là 5 MB.",
      invalidImageUrl:
        "Vui lòng nhập đường dẫn hình ảnh http:// hoặc https:// hợp lệ.",
      imageLoadFailed: "Không thể đọc tệp hình ảnh này.",
      corsError:
        "Nguồn ảnh chặn truy cập CORS. Hãy tải ảnh về máy rồi dùng mục Tải ảnh lên.",
      copyFailed:
        "Trình duyệt hiện tại không hỗ trợ sao chép trực tiếp hình ảnh.",
      pasteDenied:
        "Trình duyệt chặn đọc tự động — hãy nhấn Ctrl+V để dán.",
      exportFailed: "Không thể xuất mã QR. Vui lòng thử lại.",
    },
  },
};

export const getTranslation = (language, key) => {
  const keys = key.split(".");
  let value = translations[language];
  for (const k of keys) {
    value = value?.[k];
  }
  if (value !== undefined && value !== null) {
    return value;
  }

  if (language !== "en") {
    let fallback = translations.en;
    for (const k of keys) {
      fallback = fallback?.[k];
    }
    if (fallback !== undefined && fallback !== null) {
      return fallback;
    }
  }

  return key;
};
