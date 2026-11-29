# macOS 26 & 27 Icon Studio

## 🚀 [Open Live App → https://m-borg.github.io/mac-icon-maker/](https://m-borg.github.io/mac-icon-maker/)

> ### **[Click here to launch macOS Icon Studio](https://m-borg.github.io/mac-icon-maker/)** — 100% browser-based, zero install required.

<p align="center">
  <a href="https://m-borg.github.io/mac-icon-maker/">
    <img src="assets/screenshot.png" alt="macOS 26 & 27 Icon Studio" width="680" />
  </a>
</p>

---

A zero-dependency, 100% client-side web studio built specifically for creating modern **macOS 26 (Tahoe)** and **macOS 27 (Golden Gate)** Liquid Glass app and folder icons that conform to Apple's Human Interface Guidelines.

Drop any image, logo, or legacy icon anywhere on the page, resize and frame it with Photoshop-style Free Transform handles, customize solid colors, gradients, and Liquid Glass specular highlights, preview it live in a macOS Dock and Apps Grid, and export ready-to-use `.icns`, `.iconset.zip`, or `1024×1024` PNG files right in your browser.

---

## Apple macOS 26 & 27 HIG Compliance

Every exported icon adheres strictly to Apple's official macOS icon grid:

- **App Icons (`824 × 824` Squircle or `1024 × 1024` Xcode 27 Full-Bleed):**
  - **Finder Squircle Mode (`824 × 824`):** Centered on a `1024 × 1024` canvas with a `100 px` transparent safe margin, `185.4 px` (`22.5%`) continuous-curvature squircle geometry, and Apple's `Y +12 px / Blur 28 px` outer drop shadow.
  - **Xcode 27 Full-Bleed Mode (`1024 × 1024`):** Unmasked full-bleed output for Apple **Icon Composer**.
- **macOS 27 Liquid Glass Folder Icons:**
  - Authentic `940 px`-wide folder geometry (`x: 42..982`, `y: 134..888`) with the top-left S-curve tab, crisp white inner document strip, front pocket bevel, and **Engraved**, **Frosted**, or **Full Color** badge styles.
- **Liquid Glass Material Profiles:** Switch between **macOS 27 (Golden Gate)** crisp edge refraction and **macOS 26 (Tahoe)** classic dome sheen, plus optional **Foreground Liquid Glass Rim** highlights.
- **System Appearances:** Preview and export **Default**, **Dark**, **Clear Light**, **Clear Dark**, and **Tinted** variants.

---

## Key Features

- **Drop or Paste (`⌘V`) Anywhere:** Drag PNG, SVG, JPG, WebP, or existing icons straight onto the canvas.
- **Photoshop-Style Free Transform:** 3× full-stage pasteboard (`3072 × 3072`) with ghost crop preview outside the icon, opposite-corner anchor scaling, center-drag snapping, rotation handle, and workspace zoom (`− / 100% / +`).
- **1-Click Fit Modes:**
  - **Floating Glyph:** Fits your logo inside the safe zone with tactile 3D elevation.
  - **Fill Squircle / Fill Folder:** Expands artwork edge-to-edge inside the icon container.
- **Solid Color, Mesh & Gradient Fills:** Dedicated **Solid** color picker with hex input, Apple swatches, and pure-flat toggle, alongside **Mesh**, **Linear**, **Radial**, and **Conic** gradients.
- **Smart Image Helpers:**
  - **Auto-Trim** transparent padding and re-center logos.
  - **Match Gradient** to automatically sample colors from your dropped artwork.
  - **Remove Solid Background** with auto-sampled corner color and tolerance slider.
- **Real Client-Side Exporters:**
  - **`.icns`** — Native binary Apple Icon container (`icp4` through `ic10`) ready for Finder *Get Info* (`⌘I`) or `.app` bundles.
  - **`.iconset.zip`** — Complete 10-file Xcode / `iconutil` folder (`icon_16x16.png` to `icon_512x512@2x.png`).
  - **PNG (`1024×1024`)** — High-quality stepped downsampling.

---

## Run Locally

This project uses plain HTML, CSS, and ES modules with zero build steps:

```bash
python3 -m http.server 8123
```

Then open `http://localhost:8123`.
