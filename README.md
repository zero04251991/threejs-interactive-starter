# Three.js Interactive Starter

🌱 A free seed from [TheSeedWorks](https://github.com/zero04251991) — *free seeds, open worlds.*

A complete starting point for interactive 3D web pages, built on [three.js](https://threejs.org). **No build step, no npm** — open `index.html` through any static server and it runs.

## Run it

```bash
# any static server works, e.g.:
npx serve .
# or
python3 -m http.server 8000
```

Then open the local address it prints. (Opening the file directly with `file://` will not work — ES modules need http. That's what the server is for.)

> The import map in `index.html` loads three.js **0.160.0** from the jsDelivr CDN, so the first load needs internet. To work fully offline, download that version, drop it in a `vendor/` folder, and point the two import-map URLs at the local copies — the comment in `index.html` shows where.

## What's inside

| Feature | Where |
|---|---|
| Renderer with ACES tone mapping, soft shadows, pixel ratio capped at 2 | `src/main.js` top |
| Orbit camera — drag to rotate, scroll to zoom, touch supported, damping on | `OrbitControls` setup |
| Hover highlighting via raycasting, with a floating name label | `pickAt` + pointer handlers |
| Click-to-inspect: info panel updates with the object's name and blurb | `userData` on each mesh |
| Working UI buttons: auto-rotate toggle, wireframe toggle, randomise colours | bottom of `src/main.js` |
| Idle animation (gentle bobbing/turning), selected-object pulse | animation loop |
| `prefers-reduced-motion` respected; fully responsive layout incl. phones | CSS + JS |

The four demo objects (knot, gem, ring, sprout) are placeholders with personality — replace the `addObject(...)` calls with your own meshes or loaded models (GLTFLoader is one import away) and the interaction layer keeps working untouched.

## Build on it — natural next steps

1. **Your model** — load a `.glb` with `GLTFLoader` from `three/addons/loaders/GLTFLoader.js` and add it to the `objects` list.
2. **Your data** — drive object positions/colours from a JSON file: instant 3D chart.
3. **Post-processing** — `EffectComposer` + bloom from `three/addons/` turns this into a showcase page.
4. **Ship it** — the whole folder is static: GitHub Pages, Netlify or any web host takes it as-is.

## License

MIT — free to use, copy, modify and use commercially. A ⭐ helps other people find it.

---

## 繁體中文簡介

一個開嚟即行嘅 Three.js 互動 3D 網頁模板：唔使 build、唔使 npm，用任何靜態伺服器開 `index.html` 就得。場景、光影（ACES＋軟陰影）、軌道鏡頭、滑鼠懸停高亮＋標籤、點擊查物件資料、三粒真係運作嘅 UI 掣、手機／平板／電腦自適應，全部齊晒。四件示範物件係佔位用，換成你自己嘅模型或者數據，成套互動層唔使改。MIT 授權。
