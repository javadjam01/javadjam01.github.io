# CV

HTML/CSS source and build script for `Mohammad-Javad-Jamshidian-CV.pdf`.

## Files
- `cv.html` — A4 print template and content source (reuses the university SVG logos in `../assets/`).
- `build.sh` — Exports `cv.html` to `../Mohammad-Javad-Jamshidian-CV.pdf` via headless Chrome/Chromium and checks that it stays on a single page.
- `resume.md` — Plain Markdown copy of the same content.

## Build
Requires Google Chrome or Chromium (`google-chrome`, `chromium`, or `chromium-browser`), with `Open Sans` installed locally (`Noto Sans` / `Liberation Sans` as fallbacks). `pdfinfo` is used if available to verify the page count.

```bash
./cv/build.sh
```

To write to a different path:

```bash
./cv/build.sh /path/to/output.pdf
```
