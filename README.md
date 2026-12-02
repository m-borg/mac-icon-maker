# mac-icon-maker

Browser tool for creating modern macOS 26/27 app and folder icons.

<h3 align="center">
  <a href="https://m-borg.github.io/mac-icon-maker/" target="_blank" rel="noopener noreferrer">m-borg.github.io/mac-icon-maker</a>
</h3>

<p align="center">
  <img src="https://raw.githubusercontent.com/m-borg/mac-icon-maker/media/screenshot.jpg" alt="mac-icon-maker screenshot" width="680" />
</p>

## What it does

- **App icons:** `1024 × 1024` master canvas with an `824 × 824` continuous-curvature squircle (`R 185.4 px`, `100 px` margin) and Apple's drop shadow, plus an unmasked `1024 × 1024` export option for Xcode Icon Composer.
- **Folder icons:** macOS 27 folder shape with top-left tab, inner paper strip, and engraved, frosted, or full-color badge modes.
- **Image editing:** Drop or paste (`⌘V`) any PNG, SVG, JPG, or WebP. Move, resize, and rotate with corner handles, auto-trim transparent padding, remove solid backgrounds, or sample gradient colors from your image.
- **Materials & backgrounds:** Solid colors, mesh/linear/radial/conic gradients, Liquid Glass rim/sheen controls, and Default, Dark, Clear Light, Clear Dark, and Tinted appearance previews.
- **Export:** `.icns`, `.iconset.zip` (all 10 sizes for Xcode / `iconutil`), and `1024 × 1024` PNG.

## Run locally

```bash
python3 -m http.server 8123
```

Open `http://localhost:8123`.
