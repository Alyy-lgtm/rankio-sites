# RANKIO v14 staging

v11 with the same header, hero, colours, fonts, prices, forms and legal text. The sections below the hero and the inner page openings are new.

Rebuild: `python3 src/build.py` (reads the v11 folder, never changes it). Edit `src/x.css`, `src/x.js` and `src/build.py`, not the generated files.

Hero eyes: `python3 src/eyes.py <v11 mascot.webp> src/hero` made the files in `src/hero` from the v11 artwork.

Before launch the owner must confirm:
- `hello@rankio.agency` and `getrankio.com` are both controlled by RANKIO.
- Share tags still point to `/rankio-sites/rankio-final/`. Deploy there or update them.
- Example photos are CC BY 2.0. Keep the Photo credits page.
