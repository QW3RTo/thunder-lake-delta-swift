# VOLTAGE Underground · SUBSHIFT — modular project

## Advanced Lighting & Atmosphere

The current release adds a beat-driven Lighting Director and GPU atmosphere to
the imported project. The conversion notes below describe its starting point.

- The Play menu opens a venue selector with three clubs: the free Warehouse,
  Skyline Deck (1,800 fame and 12,000 credits), and Tidal Vault (6,500 fame and
  48,000 credits). Unlocks and the selected club are saved in browser storage.
- Skyline Deck uses a blue rooftop/terrace layout; Tidal Vault uses a green
  underwater dome and ring-shaped hall. Club selection is applied to the
  in-game venue and playfield.
- Graphics defaults to Auto (High with sustained-load fallback to Medium/Low).
  Ultra is opt-in. The old Low graphics preference is preserved.
- Light flashes scales transient lighting. Reduced motion disables the dynamic
  rig and camera motion. Playing notes and scoring feedback remain visible.
- A chart has one graded drop. The finale is a visual cue in the last active
  bars, calculated from the duration and trailing break. It awards no points.
- The smoke field and light instances use two WebGL 2 draw calls in addition
  to the existing crowd. Smoke is a layered procedural approximation. Highlights
  and soft shadows use local lighting approximations. The old Canvas rig and
  crowd sheets serve as fallbacks when WebGL 2 is unavailable.
- Run `python3 offline.py ../VOLTAGE-Underground.html` after building to create
  a single self-contained HTML copy. The modular index still requires HTTP.
- For the optional browser checks, run `node tests/director.cjs` for the continuous cue check, then serve on port 3000 and run
  `python3 tests/lighting.py` from the project root (Python Playwright and
  /usr/bin/chromium). It uses an in-memory test bridge, decoded track samples,
  timed replay, simulated note hits and software WebGL. It does not measure
  hardware iPhone frame rate or directly verify mobile Safari.

## Import history

This is a lossless asset extraction and source reorganization of the user's original
`Voltage-Underground.html` (26,023,157 bytes, SHA-256
`0528b3334ef29e70cf2508cecc36516a130ac82b2857d9979403940c7aef9d58`).
It is not a recreated game. The original source is still used. Club selection,
two venue layouts and their fame/credit unlocks have been added to the existing game;
original songs and visual assets remain unchanged.

## Quick start / Käynnistä peli

1. Extract the full ZIP, or extract **Core and all three Audio ZIPs into the same
   parent folder**. Each archive contains the same `VOLTAGE-Underground/` root;
   merge directories, do not nest them. Core is deliberately incomplete without the MP3s.
2. Open a terminal in `VOLTAGE-Underground/`.
3. Run `python3 -m http.server 8000` (on Windows: `py -m http.server 8000`).
4. Open http://localhost:8000/ in a browser. Tap **TAP FOR SOUND** if needed.
   For a phone on the same trusted local network use the computer's LAN IP and port.
   A private/static web host also works.

**Do not double-click index.html as a file:// URL:** the modular version loads audio
through HTTP fetch. No npm dependencies, frameworks, backend, or package install
are required for the browser build. Python is only needed for the included build
and verification scripts. The prebuilt `js/game.js` is already included.

## Source layout / Tiedostorakenne

| Path | Responsibility |
|---|---|
| index.html | Existing DOM, menus, game controls and inline SVG icon definitions; original font license text preserved |
| css/game.css | Original styles in original cascade order; media URLs now external |
| src/01-menu-motion.js | Menus, transitions, preview waveform and interactions |
| src/02-tracks-rhythm.js | Ten track definitions, rhythm charts, hit windows, scoring and state logic |
| src/03-audio.js | Web Audio API, analyser, kit, track decoding and audio scheduling |
| src/04-club-lighting.js | Music-reactive lighting, atmosphere, particles and menu visualizers |
| src/05-score-effects.js | Game-over graphics, scoring feedback and career/profile state definitions |
| src/06-career.js | Career-related UI and cosmetic catalog/material definitions |
| src/07-decks-hands.js | DJ equipment, cosmetics, hands and related drawing routines |
| src/08-store-menu.js | Store, rewards, profile, leaderboards and album artwork |
| src/09-show.js | Music-reactive show choreography and camera movement |
| src/09a-director.js | Song cues, transient envelopes, player response, LED chase |
| src/09b-atmosphere.js | Turbulence atlas, GPU passes and fixture placement |
| shaders/beam.*.glsl / fog.frag.glsl | Beam cross-sections, scattering and fog |
| src/10-crowd.js | WebGL 2 crowd geometry, animation, lighting and instanced rendering |
| src/11-stage.js | Stage renderer, falling notes, FX and crowd fallback |
| src/12-main.js | Main controller, screens, playback flow, input, pauses and storage |
| shaders/crowd.vert.glsl / crowd.frag.glsl | Crowd projection and rim lighting |
| assets/audio/ | 10 original tracks, menu MP3 and original WAV sound kit |
| assets/textures/ | Original club, menu, CD atlas, crowd sprites, logo, grit and favicon |
| assets/fonts/ | Four original WOFF2 fonts |
| assets-manifest.json | Exact asset byte sizes, SHA-256 hashes and original locations |
| build.py | Rebuilds the browser bundle deterministically |
| verify.py | Verifies assets, references, bundle reproducibility and JS syntax |
| js/game.js | Generated runtime; do not make persistent edits here |

### How to edit / Codex

The input was an already bundled, minified IIFE, not the original unbundled repository.
The 14 editable fragments intentionally share one JavaScript lexical scope and are
concatenated in numbered order. They are **not independent ES modules**. This avoids
changing initialization order or shared variables. The original compact variable names
remain; whitespace was added using AST-checked formatting. Shader placeholders in
fragments 09b and 10 are replaced with the exact GLSL source at build time.

After changing a fragment or shader, run:

```sh
python3 build.py
python3 verify.py
```

On Windows use `py` instead of `python3` if needed. Run `python3 verify.py --decode-audio`
for optional FFmpeg decoding tests. For core-only transfer, run
`python3 verify.py --allow-missing-music`; this only permits missing MP3 files,
not missing visual assets. Run the full check after combining the archives.

The original localStorage keys remain unchanged. Browser storage is origin-bound:
progress from the previous preview URL will not automatically appear on the new
URL or another device/account. No personal save data was exported.

## Transfer to Codex or GitHub

Core ZIP contains code, shaders, all visual assets, fonts, sound kit and documentation
but no MP3 files. Import it first if attachment limits prevent the full ZIP.
Add all three audio packs to the same folder (each individual MP3 is under 2 MB).
For GitHub, upload the extracted folder contents to a repository rather than uploading
the ZIP itself. Use a private repository if the media are not licensed for public
distribution, and check repository access before connecting Codex. Do not publish
third-party music or assets unless you have the rights. No public hosting or remote
repository was created by this conversion.

## Original conversion checks (before the lighting update)

- Original media extracted without recompression; SHA-256 manifest checked.
- The 12 source fragments were parsed before and after whitespace formatting and their
  ASTs compared (no structure changes due to formatting).
- JavaScript syntax checked using Node.js for every fragment and generated bundle.
- All local asset references and build reproducibility are checked by verify.py.
- Audio decoding checked locally with FFmpeg.
- Live gameplay/browser smoke test could not run in the available environment because
  the Chromium executable was missing. Physical mobile Safari/Chrome and shader runtime
  rendering are not verified; test those before shipping.
- Only asset loading and bundle packaging are intentionally changed. New loading now
  fetches external original MP3 and WAV files instead of decoding inline base64 data.
