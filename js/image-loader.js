/**
 * Universal Client-Side Image Decoder & Auto-Converter
 * Handles PNG, JPG/JPEG/JFIF, WebP, GIF, AVIF, BMP, ICO, SVG (even missing xmlns),
 * macOS .icns (native binary PNG extraction), HEIC/HEIF (auto-converted via libheif),
 * and TIFF/TIF (auto-converted via UTIF), regardless of missing/wrong MIME types.
 */

const loadedScripts = new Map();

function loadExternalScript(url) {
  if (loadedScripts.has(url)) return loadedScripts.get(url);
  const p = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loadedScripts.delete(url);
      reject(new Error(`Failed to load decoder script: ${url}`));
    };
    document.head.appendChild(s);
  });
  loadedScripts.set(url, p);
  return p;
}

function asciiAt(bytes, offset, len) {
  if (offset + len > bytes.length) return '';
  let out = '';
  for (let i = 0; i < len; i++) out += String.fromCharCode(bytes[offset + i]);
  return out;
}

/**
 * Inspects file magic bytes (and extension fallback) to identify the real image format
 * even when browsers report an empty or wrong MIME type.
 */
export function sniffImageFormat(bytes, filename = '', mime = '') {
  const ext = (filename || '').split('.').pop().toLowerCase();
  const lowMime = (mime || '').toLowerCase();

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) {
    return { format: 'png', mime: 'image/png' };
  }
  // JPEG: FF D8 FF
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { format: 'jpeg', mime: 'image/jpeg' };
  }
  // GIF: GIF87a / GIF89a
  if (bytes.length >= 6 && (asciiAt(bytes, 0, 6) === 'GIF87a' || asciiAt(bytes, 0, 6) === 'GIF89a')) {
    return { format: 'gif', mime: 'image/gif' };
  }
  // WebP: RIFF....WEBP
  if (bytes.length >= 12 && asciiAt(bytes, 0, 4) === 'RIFF' && asciiAt(bytes, 8, 4) === 'WEBP') {
    return { format: 'webp', mime: 'image/webp' };
  }
  // BMP: BM
  if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) {
    return { format: 'bmp', mime: 'image/bmp' };
  }
  // ICO / CUR: 00 00 01 00 or 00 00 02 00
  if (bytes.length >= 4 && bytes[0] === 0x00 && bytes[1] === 0x00 && (bytes[2] === 0x01 || bytes[2] === 0x02) && bytes[3] === 0x00) {
    return { format: 'ico', mime: 'image/x-icon' };
  }
  // Apple ICNS: 'icns'
  if (bytes.length >= 8 && asciiAt(bytes, 0, 4) === 'icns') {
    return { format: 'icns', mime: 'image/icns' };
  }
  // TIFF: II*\0 (little-endian) or MM\0* (big-endian)
  if (
    bytes.length >= 4 &&
    ((bytes[0] === 0x49 && bytes[1] === 0x49 && bytes[2] === 0x2a && bytes[3] === 0x00) ||
      (bytes[0] === 0x4d && bytes[1] === 0x4d && bytes[2] === 0x00 && bytes[3] === 0x2a))
  ) {
    return { format: 'tiff', mime: 'image/tiff' };
  }
  // ISO BMFF (HEIC / HEIF / AVIF): bytes 4..7 === 'ftyp'
  if (bytes.length >= 12 && asciiAt(bytes, 4, 4) === 'ftyp') {
    const major = asciiAt(bytes, 8, 4).toLowerCase();
    const compatEnd = Math.min(bytes.length, 64);
    const brands = [major];
    for (let o = 16; o + 4 <= compatEnd; o += 4) {
      brands.push(asciiAt(bytes, o, 4).toLowerCase());
    }
    const heicBrands = new Set(['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'hevm', 'hevs', 'mif1', 'msf1']);
    const avifBrands = new Set(['avif', 'avis']);
    if (brands.some((b) => avifBrands.has(b))) {
      return { format: 'avif', mime: 'image/avif' };
    }
    if (brands.some((b) => heicBrands.has(b))) {
      return { format: 'heic', mime: 'image/heic' };
    }
  }
  // SVG text check
  const headText = new TextDecoder('utf-8', { fatal: false }).decode(bytes.subarray(0, Math.min(bytes.length, 512))).trimStart();
  if (headText.startsWith('<svg') || (headText.startsWith('<?xml') && /<svg[\s>]/i.test(headText))) {
    return { format: 'svg', mime: 'image/svg+xml' };
  }

  // Extension / MIME fallbacks
  if (ext === 'heic' || ext === 'heif' || ext === 'hif' || lowMime.includes('heic') || lowMime.includes('heif')) {
    return { format: 'heic', mime: 'image/heic' };
  }
  if (ext === 'tif' || ext === 'tiff' || lowMime.includes('tiff')) {
    return { format: 'tiff', mime: 'image/tiff' };
  }
  if (ext === 'icns' || lowMime.includes('icns')) {
    return { format: 'icns', mime: 'image/icns' };
  }
  if (ext === 'svg' || lowMime.includes('svg')) {
    return { format: 'svg', mime: 'image/svg+xml' };
  }
  if (lowMime.startsWith('image/')) {
    return { format: ext || 'image', mime: lowMime };
  }
  return { format: ext || 'unknown', mime: lowMime || 'application/octet-stream' };
}

/**
 * Pure-JS Apple .icns parser: extracts the largest embedded PNG (up to 1024x1024).
 */
export function extractPngFromIcns(bytes) {
  if (bytes.length < 16 || asciiAt(bytes, 0, 4) !== 'icns') return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sizeOrder = {
    ic10: 1024,
    ic09: 512,
    ic14: 512,
    ic08: 256,
    ic13: 256,
    ic07: 128,
    ic12: 64,
    icp5: 32,
    ic11: 32,
    icp4: 16,
  };

  let best = null;
  let bestScore = -1;
  let offset = 8;

  while (offset + 8 <= bytes.length) {
    const ostype = asciiAt(bytes, offset, 4);
    const chunkLen = view.getUint32(offset + 4, false);
    if (chunkLen < 8 || offset + chunkLen > bytes.length) break;
    const payloadStart = offset + 8;
    const payloadLen = chunkLen - 8;

    // Check PNG signature: 89 50 4E 47
    if (
      payloadLen >= 16 &&
      bytes[payloadStart] === 0x89 &&
      bytes[payloadStart + 1] === 0x50 &&
      bytes[payloadStart + 2] === 0x4e &&
      bytes[payloadStart + 3] === 0x47
    ) {
      const score = sizeOrder[ostype] || payloadLen;
      if (score > bestScore) {
        bestScore = score;
        best = bytes.slice(payloadStart, payloadStart + payloadLen);
      }
    }
    offset += chunkLen;
  }

  return best ? new Blob([best], { type: 'image/png' }) : null;
}

/**
 * Ensures SVG text has an xmlns attribute so HTMLImageElement can always render it cleanly.
 */
function normalizeSvgBlob(bytes) {
  let text = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  if (/<svg\b(?![^>]*\bxmlns=)/i.test(text)) {
    text = text.replace(/<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return new Blob([text], { type: 'image/svg+xml;charset=utf-8' });
}

function renderSourceToCanvas(source, natW, natH, isSvg = false, maxDim = 1600) {
  const w0 = natW || 512;
  const h0 = natH || 512;
  const maxNat = Math.max(w0, h0);
  const targetMax = isSvg && maxNat < 1024 ? 1024 : Math.min(maxDim, maxNat);
  const scale = targetMax / maxNat;

  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w0 * scale));
  c.height = Math.max(1, Math.round(h0 * scale));
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, 0, 0, c.width, c.height);
  return c;
}

async function decodeBlobNatively(blob, isSvg = false) {
  // Prefer createImageBitmap for non-SVG rasters (fast, EXIF-aware, handles large photos cleanly)
  if (!isSvg && typeof createImageBitmap === 'function') {
    try {
      const bmp = await createImageBitmap(blob);
      try {
        return renderSourceToCanvas(bmp, bmp.width, bmp.height, false);
      } finally {
        if (typeof bmp.close === 'function') bmp.close();
      }
    } catch (_) {
      // Fall through to HTMLImageElement
    }
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = renderSourceToCanvas(img, img.naturalWidth || img.width, img.naturalHeight || img.height, isSvg);
        resolve(canvas);
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Browser could not decode image natively'));
    };
    img.src = url;
  });
}

async function convertHeicToPngBlob(file, onStatus) {
  onStatus?.('Converting HEIC/HEIF image…');
  const heicBlob = file.type && file.type.includes('hei')
    ? file
    : new Blob([await file.arrayBuffer()], { type: 'image/heic' });

  // 1. Primary modern libheif decoder (heic-to) — handles latest iOS/macOS HEIC photos
  try {
    if (typeof window.HeicTo !== 'function') {
      await loadExternalScript('https://cdn.jsdelivr.net/npm/heic-to@1.1.14/dist/iife/heic-to.js');
    }
    if (typeof window.HeicTo === 'function') {
      const res = await window.HeicTo({ blob: heicBlob, type: 'image/png', quality: 0.95 });
      if (res instanceof Blob) return res;
    }
  } catch (err) {
    console.warn('heic-to conversion failed, trying fallback:', err);
  }

  // 2. Secondary fallback (heic2any)
  try {
    if (typeof window.heic2any !== 'function') {
      await loadExternalScript('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');
    }
    if (typeof window.heic2any === 'function') {
      const out = await window.heic2any({ blob: heicBlob, toType: 'image/png', quality: 0.95 });
      return Array.isArray(out) ? out[0] : out;
    }
  } catch (err) {
    console.warn('heic2any fallback failed:', err);
  }

  throw new Error('Could not convert HEIC/HEIF image (check internet connection for converter or export as PNG/JPG)');
}

async function decodeTiffToCanvas(arrayBuffer, onStatus) {
  onStatus?.('Converting TIFF image…');
  if (!window.UTIF) {
    await loadExternalScript('https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.js');
  }
  const UTIF = window.UTIF;
  if (!UTIF) throw new Error('TIFF decoder unavailable');

  const ifds = UTIF.decode(arrayBuffer);
  if (!ifds || !ifds.length) throw new Error('Empty or invalid TIFF file');
  // Pick the largest page in multi-page TIFFs
  let bestIfd = ifds[0];
  for (const ifd of ifds) {
    UTIF.decodeImage(arrayBuffer, ifd);
    if ((ifd.width || 0) * (ifd.height || 0) > (bestIfd.width || 0) * (bestIfd.height || 0)) {
      bestIfd = ifd;
    }
  }
  const rgba = UTIF.toRGBA8(bestIfd);
  const src = document.createElement('canvas');
  src.width = bestIfd.width;
  src.height = bestIfd.height;
  const sctx = src.getContext('2d');
  const imgData = sctx.createImageData(bestIfd.width, bestIfd.height);
  imgData.data.set(rgba);
  sctx.putImageData(imgData, 0, 0);
  return renderSourceToCanvas(src, src.width, src.height, false);
}

/**
 * Decodes ANY dropped/pasted/selected image File or Blob into a ready-to-use <canvas>
 * (max 1600px, EXIF-oriented), auto-converting HEIC/HEIF, TIFF, ICNS, SVG, and misnamed files.
 */
export async function decodeAnyImageToCanvas(file, onStatus) {
  if (!file) throw new Error('No file provided');
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  if (bytes.length === 0) throw new Error('File is empty');

  const info = sniffImageFormat(bytes, file.name || '', file.type || '');

  // 1. Apple .icns bundle -> extract highest-resolution PNG directly
  if (info.format === 'icns') {
    const pngBlob = extractPngFromIcns(bytes);
    if (!pngBlob) {
      throw new Error('This .icns file uses a legacy non-PNG format that cannot be decoded in browser');
    }
    const canvas = await decodeBlobNatively(pngBlob, false);
    return { canvas, convertedFrom: 'ICNS' };
  }

  // 2. SVG -> normalize xmlns & MIME
  if (info.format === 'svg') {
    const svgBlob = normalizeSvgBlob(bytes);
    const canvas = await decodeBlobNatively(svgBlob, true);
    return { canvas, convertedFrom: null };
  }

  // 3. HEIC / HEIF -> try native (Safari) first, then auto-convert in JS (Chrome/Firefox)
  if (info.format === 'heic') {
    try {
      const nativeBlob = new Blob([buf], { type: 'image/heic' });
      const canvas = await decodeBlobNatively(nativeBlob, false);
      return { canvas, convertedFrom: null };
    } catch (_) {
      const pngBlob = await convertHeicToPngBlob(file, onStatus);
      const canvas = await decodeBlobNatively(pngBlob, false);
      return { canvas, convertedFrom: 'HEIC' };
    }
  }

  // 4. TIFF / TIF -> try native (Safari) first, then auto-convert via UTIF (Chrome/Firefox)
  if (info.format === 'tiff') {
    try {
      const nativeBlob = new Blob([buf], { type: 'image/tiff' });
      const canvas = await decodeBlobNatively(nativeBlob, false);
      return { canvas, convertedFrom: null };
    } catch (_) {
      const canvas = await decodeTiffToCanvas(buf, onStatus);
      return { canvas, convertedFrom: 'TIFF' };
    }
  }

  // 5. All other formats (PNG, JPG, WebP, GIF, AVIF, BMP, ICO, or misnamed files)
  // Re-wrap with the true sniffed MIME type so misnamed extensions still decode cleanly!
  const typedBlob = new Blob([buf], { type: info.mime });
  try {
    const canvas = await decodeBlobNatively(typedBlob, false);
    return { canvas, convertedFrom: null };
  } catch (firstErr) {
    // Last-resort fallback: if a file has unknown/odd header that might still be HEIC or TIFF
    if (info.format === 'unknown') {
      try {
        const pngBlob = await convertHeicToPngBlob(file, onStatus);
        const canvas = await decodeBlobNatively(pngBlob, false);
        return { canvas, convertedFrom: 'HEIC' };
      } catch (_) {
        // Ignore and throw clear error below
      }
    }
    throw firstErr;
  }
}
