import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

export const FLAG_COUNT = 365;

const W = 240;
const H = 160;
const FX = 9;
const FY = 9;
const FW = 222;
const FH = 142;
const VERSION = "crusader-flags-v2";

const COLORS = {
  white: [246, 240, 226],
  cream: [235, 221, 191],
  fieldGold: [219, 177, 68],
  trimGold: [201, 162, 64],
  red: [148, 27, 29],
  crimson: [108, 19, 32],
  burgundy: [95, 24, 49],
  navy: [25, 43, 79],
  blue: [31, 64, 112],
  purple: [76, 38, 96],
  darkgreen: [23, 67, 45],
  green: [29, 86, 57],
  black: [26, 22, 18],
  ink: [36, 30, 24]
};

// Field colors come in dark and light groups. Charges and corner marks use a
// color from the opposite group, so every design stays easy to read.
const DARK_FIELD_PAIRS = [
  ["red", "navy"], ["red", "black"], ["red", "purple"], ["red", "darkgreen"], ["red", "blue"],
  ["crimson", "navy"], ["crimson", "black"], ["crimson", "darkgreen"], ["crimson", "purple"], ["crimson", "blue"],
  ["burgundy", "navy"], ["burgundy", "black"], ["burgundy", "darkgreen"], ["burgundy", "blue"],
  ["navy", "red"], ["navy", "crimson"], ["navy", "darkgreen"], ["navy", "purple"], ["navy", "black"], ["navy", "green"],
  ["blue", "red"], ["blue", "crimson"], ["blue", "black"], ["blue", "purple"], ["blue", "green"], ["blue", "burgundy"],
  ["purple", "red"], ["purple", "navy"], ["purple", "darkgreen"], ["purple", "black"], ["purple", "green"],
  ["darkgreen", "red"], ["darkgreen", "crimson"], ["darkgreen", "navy"], ["darkgreen", "purple"], ["darkgreen", "black"],
  ["green", "red"], ["green", "crimson"], ["green", "navy"], ["green", "purple"], ["green", "black"],
  ["black", "red"], ["black", "navy"], ["black", "purple"], ["black", "burgundy"], ["black", "green"]
];
const LIGHT_FIELD_PAIRS = [
  ["white", "fieldGold"], ["fieldGold", "white"], ["white", "cream"], ["cream", "white"],
  ["cream", "fieldGold"], ["fieldGold", "cream"]
];
const DARK_CHARGES = ["red", "crimson", "burgundy", "navy", "blue", "purple", "darkgreen", "green", "black"];
const METAL_CHARGES = ["white", "fieldGold"];
const PATTERN_COUNT = 12;
const CHARGE_COUNT = 9;
const SECONDARY_COUNT = 7;

function mulberry32(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildFlagSpecs() {
  const rng = mulberry32(0x4b494e47);
  const specs = [];
  const seen = new Set();

  while (specs.length < FLAG_COUNT) {
    const lightField = rng() < 0.32;
    const pattern = Math.floor(rng() * PATTERN_COUNT);
    const pair = lightField
      ? LIGHT_FIELD_PAIRS[Math.floor(rng() * LIGHT_FIELD_PAIRS.length)]
      : DARK_FIELD_PAIRS[Math.floor(rng() * DARK_FIELD_PAIRS.length)];
    const primary = pair[0];
    const secondaryField = pattern === 0 ? null : pair[1];

    const chargeType = Math.floor(rng() * CHARGE_COUNT);
    let secondaryType = Math.floor(rng() * SECONDARY_COUNT);
    // The saltire and Jerusalem cross already use the corners.
    if (chargeType === 3 || chargeType === 4) secondaryType = 0;

    const palette = lightField ? DARK_CHARGES : METAL_CHARGES;
    const chargeColor = palette[Math.floor(rng() * palette.length)];
    let secondaryColor = secondaryType === 0 ? null : palette[Math.floor(rng() * palette.length)];
    if (secondaryType === 5 && secondaryColor === chargeColor) {
      const others = palette.filter((name) => name !== chargeColor);
      secondaryColor = others[Math.floor(rng() * others.length)];
    }

    const key = [pattern, primary, secondaryField, chargeType, chargeColor, secondaryType, secondaryColor].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    specs.push({ pattern, primary, secondaryField, chargeType, chargeColor, secondaryType, secondaryColor });
  }

  return specs;
}

function setPixel(buf, x, y, color) {
  if (x < FX || x >= FX + FW || y < FY || y >= FY + FH) return;
  const i = (y * W + x) * 3;
  buf[i] = color[0];
  buf[i + 1] = color[1];
  buf[i + 2] = color[2];
}

function setPixelRaw(buf, x, y, color) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const i = (y * W + x) * 3;
  buf[i] = color[0];
  buf[i + 1] = color[1];
  buf[i + 2] = color[2];
}

function fillRect(buf, x, y, w, h, color) {
  const x0 = Math.max(FX, Math.round(x));
  const y0 = Math.max(FY, Math.round(y));
  const x1 = Math.min(FX + FW, Math.round(x + w));
  const y1 = Math.min(FY + FH, Math.round(y + h));
  for (let yy = y0; yy < y1; yy++) {
    for (let xx = x0; xx < x1; xx++) setPixel(buf, xx, yy, color);
  }
}

function fillRectRaw(buf, x, y, w, h, color) {
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) setPixelRaw(buf, xx, yy, color);
  }
}

function fillPoly(buf, points, color) {
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [, y] of points) {
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  const yStart = Math.max(FY, Math.floor(minY));
  const yEnd = Math.min(FY + FH - 1, Math.ceil(maxY));
  for (let yy = yStart; yy <= yEnd; yy++) {
    const sy = yy + 0.5;
    const crossings = [];
    for (let i = 0; i < points.length; i++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[(i + 1) % points.length];
      if ((y1 <= sy && y2 > sy) || (y2 <= sy && y1 > sy)) {
        crossings.push(x1 + ((sy - y1) * (x2 - x1)) / (y2 - y1));
      }
    }
    crossings.sort((a, b) => a - b);
    for (let i = 0; i + 1 < crossings.length; i += 2) {
      const xa = Math.max(FX, Math.ceil(crossings[i] - 0.5));
      const xb = Math.min(FX + FW - 1, Math.floor(crossings[i + 1] - 0.5));
      for (let xx = xa; xx <= xb; xx++) setPixel(buf, xx, yy, color);
    }
  }
}

function fillCircle(buf, cx, cy, radius, color) {
  const r2 = radius * radius;
  const x0 = Math.max(FX, Math.floor(cx - radius) - 1);
  const x1 = Math.min(FX + FW - 1, Math.ceil(cx + radius) + 1);
  const y0 = Math.max(FY, Math.floor(cy - radius) - 1);
  const y1 = Math.min(FY + FH - 1, Math.ceil(cy + radius) + 1);
  for (let yy = y0; yy <= y1; yy++) {
    for (let xx = x0; xx <= x1; xx++) {
      const dx = xx + 0.5 - cx;
      const dy = yy + 0.5 - cy;
      if (dx * dx + dy * dy <= r2) setPixel(buf, xx, yy, color);
    }
  }
}

function fillRing(buf, cx, cy, outerRadius, innerRadius, color) {
  const outer2 = outerRadius * outerRadius;
  const inner2 = innerRadius * innerRadius;
  const x0 = Math.max(FX, Math.floor(cx - outerRadius) - 1);
  const x1 = Math.min(FX + FW - 1, Math.ceil(cx + outerRadius) + 1);
  const y0 = Math.max(FY, Math.floor(cy - outerRadius) - 1);
  const y1 = Math.min(FY + FH - 1, Math.ceil(cy + outerRadius) + 1);
  for (let yy = y0; yy <= y1; yy++) {
    for (let xx = x0; xx <= x1; xx++) {
      const dx = xx + 0.5 - cx;
      const dy = yy + 0.5 - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 <= outer2 && d2 >= inner2) setPixel(buf, xx, yy, color);
    }
  }
}

function thickLine(buf, x1, y1, x2, y2, width, color) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const nx = (-dy / length) * (width / 2);
  const ny = (dx / length) * (width / 2);
  fillPoly(buf, [
    [x1 + nx, y1 + ny],
    [x2 + nx, y2 + ny],
    [x2 - nx, y2 - ny],
    [x1 - nx, y1 - ny]
  ], color);
}

function rotatePoints(points, angle) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return points.map(([x, y]) => [x * cos - y * sin, x * sin + y * cos]);
}

function evenBounds(start, size, count) {
  const bounds = [];
  for (let i = 0; i <= count; i++) bounds.push(Math.round(start + (size * i) / count));
  return bounds;
}

function drawField(buf, spec) {
  const primary = COLORS[spec.primary];
  const secondary = COLORS[spec.secondaryField || spec.primary];
  fillRect(buf, FX, FY, FW, FH, primary);

  switch (spec.pattern) {
    case 0:
      break;
    case 1:
      fillRect(buf, FX + Math.round(FW / 2), FY, FW - Math.round(FW / 2), FH, secondary);
      break;
    case 2:
      fillRect(buf, FX, FY + Math.round(FH / 2), FW, FH - Math.round(FH / 2), secondary);
      break;
    case 3:
      fillRect(buf, FX + Math.round(FW / 2), FY, FW - Math.round(FW / 2), Math.round(FH / 2), secondary);
      fillRect(buf, FX, FY + Math.round(FH / 2), Math.round(FW / 2), FH - Math.round(FH / 2), secondary);
      break;
    case 4:
      fillPoly(buf, [[FX, FY], [FX, FY + FH], [FX + FW, FY + FH]], secondary);
      break;
    case 5:
      fillPoly(buf, [[FX + FW, FY], [FX + FW, FY + FH], [FX, FY + FH]], secondary);
      break;
    case 6: {
      const bounds = evenBounds(FY, FH, 6);
      for (let i = 1; i < 6; i += 2) {
        fillRect(buf, FX, bounds[i], FW, bounds[i + 1] - bounds[i], secondary);
      }
      break;
    }
    case 7: {
      const bounds = evenBounds(FX, FW, 6);
      for (let i = 1; i < 6; i += 2) {
        fillRect(buf, bounds[i], FY, bounds[i + 1] - bounds[i], FH, secondary);
      }
      break;
    }
    case 8:
      fillPoly(buf, [[FX, FY + FH], [FX + FW / 2, FY + 30], [FX + FW, FY + FH]], secondary);
      break;
    case 9:
      fillRect(buf, FX, FY, FW, 18, secondary);
      fillRect(buf, FX, FY + FH - 18, FW, 18, secondary);
      fillRect(buf, FX, FY, 18, FH, secondary);
      fillRect(buf, FX + FW - 18, FY, 18, FH, secondary);
      break;
    case 10:
      fillPoly(buf, [[FX, FY], [FX + FW, FY], [FX + FW / 2, FY + FH / 2]], secondary);
      fillPoly(buf, [[FX, FY + FH], [FX + FW, FY + FH], [FX + FW / 2, FY + FH / 2]], secondary);
      break;
    case 11: {
      const xb = evenBounds(FX, FW, 5);
      const yb = evenBounds(FY, FH, 4);
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 5; col++) {
          if ((row + col) % 2 === 1) {
            fillRect(buf, xb[col], yb[row], xb[col + 1] - xb[col], yb[row + 1] - yb[row], secondary);
          }
        }
      }
      break;
    }
    default:
      break;
  }
}

function drawGreekCross(buf, cx, cy, halfSpan, thickness, color) {
  fillRect(buf, cx - thickness / 2, cy - halfSpan, thickness, halfSpan * 2, color);
  fillRect(buf, cx - halfSpan, cy - thickness / 2, halfSpan * 2, thickness, color);
}

function drawStar(buf, cx, cy, points, outerRadius, innerRadius, rotation, color) {
  const vertices = [];
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const angle = rotation + (i * Math.PI) / points;
    vertices.push([cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]);
  }
  fillPoly(buf, vertices, color);
}

function drawCrown(buf, cx, cy, color) {
  const outline = [
    [-13, 8], [-16, -8], [-7, 0], [0, -11], [7, 0], [16, -8], [13, 8]
  ];
  fillPoly(buf, outline.map(([x, y]) => [cx + x, cy + y]), color);
  fillRect(buf, cx - 14, cy + 8, 28, 4, color);
  fillCircle(buf, cx - 16, cy - 9, 2.2, color);
  fillCircle(buf, cx, cy - 12, 2.2, color);
  fillCircle(buf, cx + 16, cy - 9, 2.2, color);
}

function drawSecondary(buf, spec, chargeColor) {
  const color = COLORS[spec.secondaryColor];
  if (spec.secondaryType === 0) return;

  if (spec.secondaryType === 5) {
    fillRect(buf, FX, FY, 60, 46, color);
    drawGreekCross(buf, FX + 30, FY + 23, 14, 8, chargeColor);
    return;
  }

  const corners = [[60, 42], [180, 42], [60, 118], [180, 118]];
  for (const [cx, cy] of corners) {
    switch (spec.secondaryType) {
      case 1:
        drawGreekCross(buf, cx, cy, 11, 7, color);
        break;
      case 2:
        drawStar(buf, cx, cy, 5, 13, 5.5, -Math.PI / 2, color);
        break;
      case 3:
        fillCircle(buf, cx, cy, 9, color);
        break;
      case 4:
        fillPoly(buf, [[cx, cy - 12], [cx + 9, cy], [cx, cy + 12], [cx - 9, cy]], color);
        break;
      case 6:
        drawCrown(buf, cx, cy, color);
        break;
      default:
        break;
    }
  }
}

function drawCharge(buf, chargeType, color) {
  const cx = 120;
  const cy = 80;
  switch (chargeType) {
    case 0: // Latin cross
      fillRect(buf, cx - 12, cy - 50, 24, 104, color);
      fillRect(buf, cx - 40, cy - 24, 80, 24, color);
      break;
    case 1: // Greek cross
      drawGreekCross(buf, cx, cy, 40, 24, color);
      break;
    case 2: // Cross pattee
      fillPoly(buf, [[cx - 8, cy], [cx - 24, cy - 44], [cx + 24, cy - 44], [cx + 8, cy]], color);
      fillPoly(buf, [[cx - 8, cy], [cx - 24, cy + 44], [cx + 24, cy + 44], [cx + 8, cy]], color);
      fillPoly(buf, [[cx, cy - 8], [cx - 44, cy - 24], [cx - 44, cy + 24], [cx, cy + 8]], color);
      fillPoly(buf, [[cx, cy - 8], [cx + 44, cy - 24], [cx + 44, cy + 24], [cx, cy + 8]], color);
      break;
    case 3: // Saltire
      thickLine(buf, FX - 10, FY - 10, FX + FW + 10, FY + FH + 10, 26, color);
      thickLine(buf, FX + FW + 10, FY - 10, FX - 10, FY + FH + 10, 26, color);
      break;
    case 4: // Jerusalem cross
      drawGreekCross(buf, cx, cy, 24, 14, color);
      for (const [ox, oy] of [[-48, -36], [48, -36], [-48, 36], [48, 36]]) {
        drawGreekCross(buf, cx + ox, cy + oy, 11, 6, color);
      }
      break;
    case 5: // Ringed cross
      fillRing(buf, cx, cy - 8, 28, 19, color);
      fillRect(buf, cx - 11, cy - 50, 22, 104, color);
      fillRect(buf, cx - 42, cy - 24, 84, 22, color);
      break;
    case 6: // Cross bottony
      drawGreekCross(buf, cx, cy, 36, 20, color);
      fillCircle(buf, cx, cy - 36, 11, color);
      fillCircle(buf, cx, cy + 36, 11, color);
      fillCircle(buf, cx - 36, cy, 11, color);
      fillCircle(buf, cx + 36, cy, 11, color);
      break;
    case 7: { // Maltese cross
      const arm = [[-10, -2], [10, -2], [28, -42], [0, -34], [-28, -42]];
      for (let i = 0; i < 4; i++) {
        const points = rotatePoints(arm, (i * Math.PI) / 2).map(([x, y]) => [cx + x, cy + y]);
        fillPoly(buf, points, color);
      }
      fillRect(buf, cx - 10, cy - 10, 20, 20, color);
      break;
    }
    case 8: // Cross potent
      drawGreekCross(buf, cx, cy, 38, 18, color);
      fillRect(buf, cx - 20, cy - 46, 40, 10, color);
      fillRect(buf, cx - 20, cy + 36, 40, 10, color);
      fillRect(buf, cx - 46, cy - 20, 10, 40, color);
      fillRect(buf, cx + 36, cy - 20, 10, 40, color);
      break;
    default:
      break;
  }
}

export function renderFlagPixels(spec) {
  const buf = Buffer.alloc(W * H * 3);
  fillRectRaw(buf, 0, 0, W, H, COLORS.trimGold);
  fillRectRaw(buf, 6, 6, W - 12, H - 12, COLORS.ink);
  drawField(buf, spec);
  const chargeColor = COLORS[spec.chargeColor];
  drawSecondary(buf, spec, chargeColor);
  drawCharge(buf, spec.chargeType, chargeColor);
  return buf;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([length, typeBuf, data, crc]);
}

function encodePng(rgb) {
  const stride = 1 + W * 3;
  const raw = Buffer.alloc(H * stride);
  for (let y = 0; y < H; y++) {
    raw[y * stride] = 0;
    rgb.copy(raw, y * stride + 1, y * W * 3, (y + 1) * W * 3);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;
  ihdr[9] = 2;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const idat = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

export function flagFileName(dayNumber) {
  const clamped = ((Math.trunc(dayNumber) - 1) % FLAG_COUNT + FLAG_COUNT) % FLAG_COUNT + 1;
  return `flag-${String(clamped).padStart(3, "0")}.png`;
}

export function writeFlags(outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const versionPath = path.join(outDir, ".version");
  let complete = false;
  try {
    complete = fs.readFileSync(versionPath, "utf8").trim() === VERSION;
  } catch {
    complete = false;
  }
  if (complete) {
    for (let day = 1; day <= FLAG_COUNT; day++) {
      if (!fs.existsSync(path.join(outDir, flagFileName(day)))) {
        complete = false;
        break;
      }
    }
  }
  if (complete) return;

  const specs = buildFlagSpecs();
  for (let i = 0; i < specs.length; i++) {
    fs.writeFileSync(path.join(outDir, flagFileName(i + 1)), encodePng(renderFlagPixels(specs[i])));
  }
  fs.writeFileSync(versionPath, `${VERSION}\n`, "utf8");
}
