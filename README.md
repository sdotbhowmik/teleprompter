# ScriptPractice - Pro Teleprompter

A browser-based teleprompter for recording presentations, videos and practice sessions. Write or import scripts, control scroll speed and text size, use voice-activated scrolling, mirror mode, a webcam overlay and built-in recording.

**Live:** [teleprompter.subrata.tech](https://teleprompter.subrata.tech/)  
**Portfolio:** [subrata.tech](https://subrata.tech/)

## Features

- **Script library:** multiple scripts saved in `localStorage` with create, rename, delete and switch support.
- **Rich text editor:** bold, italic and brand-color highlighting.
- **Import scripts:** import `.txt`, `.md` or `.markdown` files as new scripts.
- **Practice mode:** fullscreen-friendly teleprompter with adjustable speed (1-100%) and text size (24-120px).
- **Voice-activated scrolling:** uses browser Speech Recognition to auto-scroll while you speak and pause on silence.
- **Mirror mode:** horizontal text mirroring for beam-splitter teleprompter glass.
- **Webcam overlay & recording:** preview camera in the corner and record practice sessions as WebM (with codec fallback).
- **Auto-hiding controls:** controls fade out while scrolling and return on mouse/touch movement.
- **Script editing shortcuts:** `Ctrl/⌘ + Enter` in editor starts practice? Use the **START PRACTICE** button.
- **Keyboard shortcuts in practice mode:** Space play/pause, `+`/`-` speed, `R` reset, `M` mirror, `F` fullscreen, `Esc` back.
- **Responsive:** works on desktop and mobile screens.

## Usage

1. Open [teleprompter.subrata.tech](https://teleprompter.subrata.tech/).
2. Write/paste your script in the editor or use the library sidebar to manage scripts.
3. Adjust **PACE** and **TEXT SIZE**.
4. Click **START PRACTICE**.
5. Use the top/bottom controls or keyboard shortcuts while presenting.
6. Enable the **camera** button to show a webcam overlay; enable **record** to save a practice recording.

## Project structure

```text
index.html       Static app (UI + styles + logic)
assets/logo.png  Brand logo
README.md        Project documentation
```

## Recent refinements

- Fixed practice controls blocking background clicks and added reliable auto-hide for controls.
- Fixed teleprompter scroll to start at the reading guide line and stop when the last line reaches the guide.
- Added mirror mode, toast notifications, import script support, keyboard shortcuts and responsive mobile styles.
- Added recording timer, safe codec fallback and clearer camera/recording error messages.
- Escaped script library names, hardened localStorage loading and improved voice-recognition restart/error handling.

## Developer

**Subrata Kumar Bhowmik**

- Website: [subrata.tech](https://subrata.tech/)
- GitHub: [github.com/sdotbhowmik](https://github.com/sdotbhowmik)
- Email: [sdotbhowmik@gmail.com](mailto:sdotbhowmik@gmail.com)
