import QRCode from "qrcode";

/**
 * Precision QR Canvas & Vector SVG Renderer
 * Supports custom module shapes (square, rounded, dots, diamond),
 * finder eye patterns (square, rounded, circle), safe center logo halo,
 * and optional Swiss bottom caption frame.
 */

const isFinderModule = (r, c, count) => {
  const topLeft = r < 7 && c < 7;
  const topRight = r < 7 && c >= count - 7;
  const bottomLeft = r >= count - 7 && c < 7;
  return topLeft || topRight || bottomLeft;
};

const drawRoundedRect = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
};

const loadImageElement = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    if (src && !src.startsWith("data:") && !src.startsWith("blob:")) {
      img.crossOrigin = "anonymous";
    }
    const timer = setTimeout(() => {
      reject(new Error("Image load timeout"));
    }, 5000);
    img.onload = () => {
      clearTimeout(timer);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      reject(new Error("Failed to load image"));
    };
    img.src = src;
  });

const imageToDataUrl = (img) => {
  try {
    const tmp = document.createElement("canvas");
    tmp.width = img.naturalWidth || img.width;
    tmp.height = img.naturalHeight || img.height;
    const tctx = tmp.getContext("2d");
    tctx.drawImage(img, 0, 0);
    return tmp.toDataURL("image/png");
  } catch {
    return null;
  }
};

const drawFinderEyeCanvas = (ctx, x, y, modSize, eyeStyle, fgColor, bgColor) => {
  const outer = modSize * 7;
  const middle = modSize * 5;
  const inner = modSize * 3;

  if (eyeStyle === "circle") {
    const cx = x + outer / 2;
    const cy = y + outer / 2;
    ctx.fillStyle = fgColor;
    ctx.beginPath();
    ctx.arc(cx, cy, outer / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(cx, cy, middle / 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = fgColor;
    ctx.beginPath();
    ctx.arc(cx, cy, inner / 2, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  const outerRadius = eyeStyle === "rounded" ? modSize * 1.6 : 0;
  const midRadius = eyeStyle === "rounded" ? modSize * 1.1 : 0;
  const innerRadius = eyeStyle === "rounded" ? modSize * 0.7 : 0;

  ctx.fillStyle = fgColor;
  drawRoundedRect(ctx, x, y, outer, outer, outerRadius);
  ctx.fill();

  ctx.fillStyle = bgColor;
  drawRoundedRect(ctx, x + modSize, y + modSize, middle, middle, midRadius);
  ctx.fill();

  ctx.fillStyle = fgColor;
  drawRoundedRect(
    ctx,
    x + modSize * 2,
    y + modSize * 2,
    inner,
    inner,
    innerRadius
  );
  ctx.fill();
};

/**
 * Render styled QR code directly onto a target HTMLCanvasElement.
 * Returns { width, height, moduleCount, logoDrawn }.
 */
export const renderQrToCanvas = async (canvas, config) => {
  const {
    text,
    size = 320,
    margin = 2,
    errorCorrectionLevel = "H",
    fgColor = "#0F172A",
    bgColor = "#FFFFFF",
    dotStyle = "rounded",
    eyeStyle = "rounded",
    logo = null,
    frame = { enabled: false, label: "SCAN ME" },
  } = config;

  const qr = QRCode.create(text, { errorCorrectionLevel });
  const count = qr.modules.size;
  const totalModules = count + margin * 2;
  const modSize = size / totalModules;

  const frameHeight = frame?.enabled ? Math.round(size * 0.16) : 0;
  const canvasWidth = size;
  const canvasHeight = size + frameHeight;

  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Background fill
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Subtle frame footer bar
  if (frame?.enabled) {
    const label = (frame.label || "SCAN ME").trim().slice(0, 28) || "SCAN ME";
    const barY = size;
    const padX = Math.round(size * 0.08);
    const pillH = Math.round(frameHeight * 0.68);
    const pillY = barY + Math.round((frameHeight - pillH) / 2) - Math.round(size * 0.015);
    const pillW = canvasWidth - padX * 2;

    ctx.fillStyle = fgColor;
    drawRoundedRect(ctx, padX, pillY, pillW, pillH, pillH / 2);
    ctx.fill();

    ctx.fillStyle = bgColor;
    const fontSize = Math.max(12, Math.round(pillH * 0.48));
    ctx.font = `700 ${fontSize}px "Be Vietnam Pro", -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label.toUpperCase(), canvasWidth / 2, pillY + pillH / 2 + 0.5);
  }

  // Compute safe logo clearance zone (so no clipped half-dots poke behind logo)
  const hasLogo = Boolean(logo?.src);
  const logoRatio = Math.min(0.28, Math.max(0.14, logo?.sizeRatio ?? 0.22));
  const logoDrawSize = size * logoRatio;
  const haloPadding = logo?.halo !== false ? Math.max(4, size * 0.022) : 0;
  const clearRadius = hasLogo ? logoDrawSize / 2 + haloPadding : 0;
  const qrCenter = size / 2;

  // Draw data modules
  ctx.fillStyle = fgColor;
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!qr.modules.get(r, c)) continue;
      if (isFinderModule(r, c, count)) continue;

      const x = (c + margin) * modSize;
      const y = (r + margin) * modSize;
      const cx = x + modSize / 2;
      const cy = y + modSize / 2;

      // Clear modules underneath center logo halo for cleaner visual & scan contrast
      if (hasLogo && logo?.halo !== false) {
        if (logo?.shape === "rounded") {
          const halfBox = clearRadius * 0.94;
          if (
            Math.abs(cx - qrCenter) < halfBox &&
            Math.abs(cy - qrCenter) < halfBox
          ) {
            continue;
          }
        } else {
          const dist = Math.hypot(cx - qrCenter, cy - qrCenter);
          if (dist < clearRadius) continue;
        }
      }

      if (dotStyle === "dots") {
        ctx.beginPath();
        ctx.arc(cx, cy, modSize * 0.44, 0, Math.PI * 2);
        ctx.fill();
      } else if (dotStyle === "rounded") {
        const inset = modSize * 0.06;
        const w = modSize - inset * 2;
        drawRoundedRect(ctx, x + inset, y + inset, w, w, w * 0.34);
        ctx.fill();
      } else if (dotStyle === "diamond") {
        const half = modSize * 0.49;
        ctx.beginPath();
        ctx.moveTo(cx, cy - half);
        ctx.lineTo(cx + half, cy);
        ctx.lineTo(cx, cy + half);
        ctx.lineTo(cx - half, cy);
        ctx.closePath();
        ctx.fill();
      } else {
        // Crisp square with tiny overlap to avoid subpixel seams
        ctx.fillRect(x, y, modSize + 0.35, modSize + 0.35);
      }
    }
  }

  // Draw three 7×7 finder eyes
  const offset = margin * modSize;
  drawFinderEyeCanvas(ctx, offset, offset, modSize, eyeStyle, fgColor, bgColor);
  drawFinderEyeCanvas(
    ctx,
    (count - 7 + margin) * modSize,
    offset,
    modSize,
    eyeStyle,
    fgColor,
    bgColor
  );
  drawFinderEyeCanvas(
    ctx,
    offset,
    (count - 7 + margin) * modSize,
    modSize,
    eyeStyle,
    fgColor,
    bgColor
  );

  // Draw optional center logo / sticker
  let logoDrawn = false;
  if (hasLogo) {
    try {
      const img = await loadImageElement(logo.src);
      const half = logoDrawSize / 2;

      // Halo backdrop
      if (logo.halo !== false) {
        ctx.save();
        ctx.fillStyle = bgColor;
        const haloSize = logoDrawSize + haloPadding * 2;
        if (logo.shape === "rounded") {
          drawRoundedRect(
            ctx,
            qrCenter - haloSize / 2,
            qrCenter - haloSize / 2,
            haloSize,
            haloSize,
            haloSize * 0.24
          );
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(qrCenter, qrCenter, haloSize / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Clipped center image (aspect-ratio cover fit)
      ctx.save();
      if (logo.shape === "rounded") {
        drawRoundedRect(
          ctx,
          qrCenter - half,
          qrCenter - half,
          logoDrawSize,
          logoDrawSize,
          logoDrawSize * 0.2
        );
      } else {
        ctx.beginPath();
        ctx.arc(qrCenter, qrCenter, half, 0, Math.PI * 2);
      }
      ctx.clip();

      const natW = img.naturalWidth || img.width || 1;
      const natH = img.naturalHeight || img.height || 1;
      const scale = Math.max(logoDrawSize / natW, logoDrawSize / natH);
      const drawW = natW * scale;
      const drawH = natH * scale;
      ctx.drawImage(img, qrCenter - drawW / 2, qrCenter - drawH / 2, drawW, drawH);
      ctx.restore();
      logoDrawn = true;
    } catch {
      logoDrawn = false;
    }
  }

  return { width: canvasWidth, height: canvasHeight, moduleCount: count, logoDrawn };
};

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const buildFinderEyeSvg = (x, y, modSize, eyeStyle, fgColor, bgColor) => {
  const outer = modSize * 7;
  const middle = modSize * 5;
  const inner = modSize * 3;
  if (eyeStyle === "circle") {
    const cx = (x + outer / 2).toFixed(2);
    const cy = (y + outer / 2).toFixed(2);
    return [
      `<circle cx="${cx}" cy="${cy}" r="${(outer / 2).toFixed(2)}" fill="${fgColor}"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${(middle / 2).toFixed(2)}" fill="${bgColor}"/>`,
      `<circle cx="${cx}" cy="${cy}" r="${(inner / 2).toFixed(2)}" fill="${fgColor}"/>`,
    ].join("");
  }
  const rOut = eyeStyle === "rounded" ? (modSize * 1.6).toFixed(2) : "0";
  const rMid = eyeStyle === "rounded" ? (modSize * 1.1).toFixed(2) : "0";
  const rIn = eyeStyle === "rounded" ? (modSize * 0.7).toFixed(2) : "0";
  return [
    `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${outer.toFixed(2)}" height="${outer.toFixed(2)}" rx="${rOut}" fill="${fgColor}"/>`,
    `<rect x="${(x + modSize).toFixed(2)}" y="${(y + modSize).toFixed(2)}" width="${middle.toFixed(2)}" height="${middle.toFixed(2)}" rx="${rMid}" fill="${bgColor}"/>`,
    `<rect x="${(x + modSize * 2).toFixed(2)}" y="${(y + modSize * 2).toFixed(2)}" width="${inner.toFixed(2)}" height="${inner.toFixed(2)}" rx="${rIn}" fill="${fgColor}"/>`,
  ].join("");
};

/**
 * Generate a standalone scalable SVG document with custom geometry, frame, and embedded center logo.
 */
export const renderQrToSvgString = async (config) => {
  const {
    text,
    size = 512,
    margin = 2,
    errorCorrectionLevel = "H",
    fgColor = "#0F172A",
    bgColor = "#FFFFFF",
    dotStyle = "rounded",
    eyeStyle = "rounded",
    logo = null,
    frame = { enabled: false, label: "SCAN ME" },
  } = config;

  const qr = QRCode.create(text, { errorCorrectionLevel });
  const count = qr.modules.size;
  const totalModules = count + margin * 2;
  const modSize = size / totalModules;

  const frameHeight = frame?.enabled ? Math.round(size * 0.16) : 0;
  const width = size;
  const height = size + frameHeight;

  const hasLogo = Boolean(logo?.src);
  const logoRatio = Math.min(0.28, Math.max(0.14, logo?.sizeRatio ?? 0.22));
  const logoDrawSize = size * logoRatio;
  const haloPadding = logo?.halo !== false ? Math.max(4, size * 0.022) : 0;
  const clearRadius = hasLogo ? logoDrawSize / 2 + haloPadding : 0;
  const qrCenter = size / 2;

  const parts = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="geometricPrecision">`
  );

  let embeddedLogoHref = null;
  if (hasLogo) {
    try {
      if (logo.src.startsWith("data:")) {
        embeddedLogoHref = logo.src;
      } else {
        const img = await loadImageElement(logo.src);
        embeddedLogoHref = imageToDataUrl(img);
      }
    } catch {
      embeddedLogoHref = null;
    }
  }

  if (embeddedLogoHref) {
    const half = logoDrawSize / 2;
    const clipShape =
      logo.shape === "rounded"
        ? `<rect x="${(qrCenter - half).toFixed(2)}" y="${(qrCenter - half).toFixed(2)}" width="${logoDrawSize.toFixed(2)}" height="${logoDrawSize.toFixed(2)}" rx="${(logoDrawSize * 0.2).toFixed(2)}"/>`
        : `<circle cx="${qrCenter.toFixed(2)}" cy="${qrCenter.toFixed(2)}" r="${half.toFixed(2)}"/>`;
    parts.push(`<defs><clipPath id="qr-logo-clip">${clipShape}</clipPath></defs>`);
  }

  parts.push(`<rect width="${width}" height="${height}" fill="${bgColor}"/>`);

  // Data modules
  const shapes = [];
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!qr.modules.get(r, c) || isFinderModule(r, c, count)) continue;

      const x = (c + margin) * modSize;
      const y = (r + margin) * modSize;
      const cx = x + modSize / 2;
      const cy = y + modSize / 2;

      if (hasLogo && logo?.halo !== false) {
        if (logo?.shape === "rounded") {
          const halfBox = clearRadius * 0.94;
          if (Math.abs(cx - qrCenter) < halfBox && Math.abs(cy - qrCenter) < halfBox) {
            continue;
          }
        } else if (Math.hypot(cx - qrCenter, cy - qrCenter) < clearRadius) {
          continue;
        }
      }

      if (dotStyle === "dots") {
        shapes.push(
          `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(modSize * 0.44).toFixed(2)}"/>`
        );
      } else if (dotStyle === "rounded") {
        const inset = modSize * 0.06;
        const w = modSize - inset * 2;
        shapes.push(
          `<rect x="${(x + inset).toFixed(2)}" y="${(y + inset).toFixed(2)}" width="${w.toFixed(2)}" height="${w.toFixed(2)}" rx="${(w * 0.34).toFixed(2)}"/>`
        );
      } else if (dotStyle === "diamond") {
        const half = modSize * 0.49;
        shapes.push(
          `<polygon points="${cx.toFixed(2)},${(cy - half).toFixed(2)} ${(cx + half).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(cy + half).toFixed(2)} ${(cx - half).toFixed(2)},${cy.toFixed(2)}"/>`
        );
      } else {
        shapes.push(
          `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${(modSize + 0.25).toFixed(2)}" height="${(modSize + 0.25).toFixed(2)}"/>`
        );
      }
    }
  }
  parts.push(`<g fill="${fgColor}">${shapes.join("")}</g>`);

  // Finder eyes
  const offset = margin * modSize;
  parts.push(buildFinderEyeSvg(offset, offset, modSize, eyeStyle, fgColor, bgColor));
  parts.push(
    buildFinderEyeSvg(
      (count - 7 + margin) * modSize,
      offset,
      modSize,
      eyeStyle,
      fgColor,
      bgColor
    )
  );
  parts.push(
    buildFinderEyeSvg(
      offset,
      (count - 7 + margin) * modSize,
      modSize,
      eyeStyle,
      fgColor,
      bgColor
    )
  );

  // Embedded center logo
  if (embeddedLogoHref) {
    const half = logoDrawSize / 2;
    if (logo.halo !== false) {
      const haloSize = logoDrawSize + haloPadding * 2;
      if (logo.shape === "rounded") {
        parts.push(
          `<rect x="${(qrCenter - haloSize / 2).toFixed(2)}" y="${(qrCenter - haloSize / 2).toFixed(2)}" width="${haloSize.toFixed(2)}" height="${haloSize.toFixed(2)}" rx="${(haloSize * 0.24).toFixed(2)}" fill="${bgColor}"/>`
        );
      } else {
        parts.push(
          `<circle cx="${qrCenter.toFixed(2)}" cy="${qrCenter.toFixed(2)}" r="${(haloSize / 2).toFixed(2)}" fill="${bgColor}"/>`
        );
      }
    }
    parts.push(
      `<image href="${embeddedLogoHref}" x="${(qrCenter - half).toFixed(2)}" y="${(qrCenter - half).toFixed(2)}" width="${logoDrawSize.toFixed(2)}" height="${logoDrawSize.toFixed(2)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#qr-logo-clip)"/>`
    );
  }

  // Optional bottom caption frame
  if (frame?.enabled) {
    const label = escapeXml((frame.label || "SCAN ME").trim().slice(0, 28) || "SCAN ME").toUpperCase();
    const padX = Math.round(size * 0.08);
    const pillH = Math.round(frameHeight * 0.68);
    const pillY = size + Math.round((frameHeight - pillH) / 2) - Math.round(size * 0.015);
    const pillW = width - padX * 2;
    const fontSize = Math.max(12, Math.round(pillH * 0.48));
    parts.push(
      `<rect x="${padX}" y="${pillY}" width="${pillW}" height="${pillH}" rx="${(pillH / 2).toFixed(2)}" fill="${fgColor}"/>`,
      `<text x="${(width / 2).toFixed(2)}" y="${(pillY + pillH / 2 + fontSize * 0.34).toFixed(2)}" text-anchor="middle" fill="${bgColor}" font-family="Be Vietnam Pro, system-ui, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="1.2">${label}</text>`
    );
  }

  parts.push("</svg>");
  return parts.join("");
};
