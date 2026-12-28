# RANKIO v16 (staging)
- Rebuild: `python3 src/build.py`. It reads v14 and writes this folder. v11 and v14 are never changed.
- Theme: "Cheetah Brown" (chosen by the owner), in `src/site.css`. 3D scenes and demos: `src/site.js`. Page content: `src/build.py`.
- Platform logos: `src/logo`, from the Iconify "logos" and "skill-icons" sets. The marks belong to their owners.
- Fonts: Anton for headings, Manrope for text, the same as the hero.
- To upload: everything except `src` and this file.
- Header: clear glass pill in `src/site.css` and `src/site.js`. Chrome, Edge and Android bend the page at its rim; Safari and all iPhone browsers show frosted glass. The logo face is Sora and the links are JetBrains Mono, both cut to the letters used, in `src/font` (SIL Open Font License). On touch screens the bend pauses while the page scrolls.
- Audit band mascot: `src/img/mascot.avif` and `.webp`. Replace both files to change the pose (548x426, transparent).
- Ad ring on Home and Services: six square posters, `src/img/ad-*.avif` and `.webp` (720x720). Order and tags are in `ADS` in `src/build.py`; the first one ends at the front.
- Other 3D images in `src/img/` (AVIF and WebP): `top-*` (top of Services, Plans, Process, FAQ, Audit), `dashboard` (Home, example data), `biz-*` (business types on Services), `answer` and `thumb` (AEO/GEO and SEO scenes). All are original renders, not stock photos.
