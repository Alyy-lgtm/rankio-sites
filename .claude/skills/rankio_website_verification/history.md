# RANKIO Website Verification History

Incident history behind the rules in SKILL.md. The full correction history lives in ~/memory/topics/rankio-website-final.md.

## r16, r17 and r18 (2026-12-14)

- Alyy reported twice that the desktop header still looked broken and the dashboard card was not looping.
- The first diagnosis blamed his phone cache after a clean 1440px render. The exact live r17 files rendered at 980px showed a real defect: the audit pill squeezed the slash nav into two lines.
- The r16 loop code was present in JavaScript and grep found it, yet it never auto-started until Play was pressed.
- Both defects were fixed in r18 and verified live: the header pill removed from all 9 pages, and the dashboard loop auto-starts.

## Editorial staging e2 (2026-12-17)

- The Black + Ivory Editorial staging build was sent as verified with a passing contrast audit, every checked element 4.3 to 1 or better.
- Alyy called it a creepy flopped website on his phone: industry pills text nearly invisible on white pills (1.14 to 1), the top line faint on black (2.10 to 1), and Local Services card subtext pale on ivory (1.33 to 1). The audit had sampled elements.
- The build also claimed Omnirush motion from CSS durations, but no card animations existed. The header was only a thin gold scroll-progress line, not a real-time 3D shrink.

## Navy staging e3 (2026-12-17)

- Rebuilt as Royal Navy + Gold with a floating pill header and 26 visual-panel cards, and a full-element contrast audit with 0 failures except the locked hero.
- Alyy rejected it because the header shrink of 66px to 60px was too small to see on his phone, and ordered the original theme back.

## Revert staging e4 (2026-12-17)

- The original r18 Honey Gold and ivory theme was restored on staging, with a floating pill header shrinking 76px to 48px and the logo 32px to 22px, measured at scroll 0, 80, 160 and 320.
- Published to staging (?v=e4) and verified live: 9 of 9 pages 200, theme-color #C48A06, navy CSS and JS gone. The live site stayed r18 untouched. No verdict on e4 was recorded. The e5 round superseded it.

## Staging e5 to e16 (2026-12-17 to 2026-12-18)

- e5: the first verify run reported false failures because it queried literal `.rv` while the live reveal engine renames it to `.gsx-rv`, and used `innerText` where CSS uppercases headings. The corrected run confirmed the site.
- e6: the publish live check returned a count of 0 for the new footer text with a nonzero exit, yet the message announced the footer live. The footer strip's twinkle also showed zero changed pixels until the SVG was inlined, because Chrome does not animate an SVG loaded as an image.
- e7: the footer was re-derived from the reference again and Alyy rejected it as changed. e8 transplanted the exact e7 footer block with a diff proving only the footer changed, and it passed.
- e9 and e10: verify scripts measured a smooth scroll mid-flight and reported the pill still visible at the footer, and a layout that grew after the first scroll left the strip short at max scroll. Settled re-runs confirmed the behaviour.
- e12: a case-sensitive text check falsely reported "Illustrative demo" missing because the label renders uppercase through CSS text transform.
- e13: code-rebuilt panels measured clean and were still rejected by Alyy as creepy interfaces, with letter tiles, a flat gold folder, an empty ROAS card and a dotted sidebar as the named defects.
- e15: Alyy judged e15 from e13 screenshots captured about 30 minutes before the e15 link went out. The hero diffs against the stale e13 baseline were a capture artifact from a missing scrollbar, and an apples-to-apples re-test showed a hero diff of 0. Alyy then reverted staging to r18 without reasons.
- e15 and e16: the duplicate method is crops of the reference images themselves, not code rebuilds. e16, the dark duplicate from his five new reference images, was reverted from staging on 2026-12-19 at his order, with no reason given. Live stays r18.

## Staging e17 and e18 (2026-12-19)

- e17: the PDF reconstruction brief rebuild, verified with the hero byte-identical at 0.0 percent diff, zero console errors and the dashboard 50 percent bug fixed, was staged and then reverted on 2026-12-19 at his order, with no reason given.
- e18: the same-to-same rebuild from his six new reference images, verified with hero 0.0 percent diff and a 441-row link audit with zero failures, went live on his explicit order on 2026-12-19 and was reverted about six minutes later at his order, with no reason given. Live and staging are r18 again.
- A second e18 builder spawned by a proactive look collided with the main-chat builder mid-round. It changed nothing and stood down, and the one-builder-only rule is now in memory. The verification in both rounds held, so the reversals record taste with no reason given, not a missed defect.

## Arena V2.0 staging (2026-12-19)

- Arena's V2.0 code arrived in three partial chat responses, each cut off or failed mid-response. The browser task collected the code from the chat without refreshing or clicking Retry.
- One plans.html read returned a stale variant (title "Plans & Pricing | RANKIO", comparison table, data-estimator attributes) that two consecutive later reads contradicted. The staged version was the one two consecutive reads agreed on. The PDF backup of the chat page captured only 913 bytes of text and held none of the eight chat-only files, so a page PDF is not proof the code was captured.
- A brace balance check on the collected files caught 2 missing closing braces in each of css/base.css, css/components.css and css/responsive.css, missing @keyframes mascot-breathe and orbitSpin used by pages.css, a plans.html estimator markup that does not match js/estimator.js, an experience.js SEO demo that never calls renderSearch, and unclosed footer divs in js/main.js. All were left exactly as delivered at Alyy's same-to-same order and flagged, not fixed.
- The vetoed header Free Audit button was removed everywhere and the real cheetah poses were swapped in for arena's cartoon SVG mascot, both at Alyy's order. The cookies tail, 404, robots.txt and README were completed by Iggy.
- V2 was staged in a new folder, rankio-v2-staging, because push-files cannot delete and the old r18 folder files would have stayed live beside the flat V2 files. Commit 4234a72e, 21 paths, all 21 URLs 200, theme-color #faf7ef, no header Free Audit button. Live r18 untouched.
- The animated-footer instructions first described the strip in words (dome, telescope, hills, moon), so arena redrew its own strip. The corrected instructions point at the exact screenshot and forbid redrawing: animate the exact strip, do not redraw it.

## V3 staging (2026-12-20)

- Arena's V3 spec was collected from the new part of the arena chat only, from the user's "full creative freedom" message to "Main personally RANKIO ko aisi website banana chahta hoon", with the old conversation excluded and the page saved as a PDF backup. The V3 master file was saved whole, 39 sections.
- The first V3 build staged arena's spec on the r18 base in a new folder, rankio-v3-staging, with the vetoed header Free Audit button out and forms mailto-only. It shipped a scarf-bust logo left over from old V2 work and Manrope fonts. Alyy caught both: the logo must be the old 160 head-only cheetah and the fonts must be omnirush style. The fix proved the logo byte-identical to r18 by sha256 and remapped all 103 font-family declarations to DM Sans plus IBM Plex Mono, with Manrope, Anton and Barlow at zero matches tree-wide.
- Alyy then ordered his own audit instead of arena's old master instructions, with seven screenshots. The rebuild from that audit fixed the stats numbers, replaced the work cards' fake skeleton bars with real mini visuals, recolored the teal card gold, gave each white card its own character, and replaced the V3 hero with web5new's hero same-to-same, verified pixel-identical at 390px. The FAQ grey bar and the dashboard struck-through line in his screenshots reproduced in no clean render, so they were reported plainly as unreproduced with a request for a fresh screenshot with scroll position.
- The audit-fix push was killed by a runtime restart mid-call. The live check showed the old index still served and hero.css 404, so the retry pushed once instead of twice.
- A Pinterest pin interface was then applied in a separate polish round: the pin was gated behind sign-in until Alyy signed in himself in the browser, after which the browser described the 12-second monster landing-page video. The font was matched by rendering Nunito, Baloo 2, Fredoka and Quicksand side by side in Chrome against crops of the reference text. Only Nunito matched the double-story a, single-story g and round o.
- Alyy ordered "V 18 wapis kardoo old", so rankio-v3-staging was reverted to r18, verified live by theme-color #C48A06 and r18 version queries. V3 work is preserved in git history. He then locked the old r18 and the arena V2 staging: neither updates without his explicit order.

## Pin staging (2026-12-20 to 2026-12-21)

- A separate first-impression interface was built in rankio-pin-staging from the same Pinterest reference, with Alyy's own mapping: hero in RANKIO theme with the mascot big, four original gold badges instead of the mascot in Exclusive Approach, the pointing mascot in professional pose on a gold card, and the plans carousel with the mascot in the middle and original badges on the sides, cycling its highlight. Nunito was self-hosted as a single variable woff2. Learn More buttons land on the real r18 multipages. Locked r18, V2 staging and V3 staging were verified untouched after the push.
- Alyy then asked for a Nano Banana 3 prompt guide with full desktop screenshots of the RANKIO site. The kit was built with 9 full-page 1440px screenshots, 3 mascot files and a prompt guide. Flow takes images only, not ZIPs, so the 9 screenshots and 3 mascots were sent as individual images instead. Nano Banana makes flat pictures, not websites, so Iggy rebuilds the text as real HTML.

## Arena ZIP stagings v19 to v25 and redesign r19 (2026-12-23 to 2026-12-25)

- Seven arena ZIPs were staged as-is in their own folders, live r18 untouched: v19 hero, v20 footer, v21 footer, v22 motion, v23 new UI, v25 "live", redesign r19. The stage-as-is order was restated for v23: stage exactly as sent, nothing changed from Iggy's side. The v25 ZIP's README-DEPLOY.md said to upload its contents to rankio-final/ replacing the old files, which was not followed, because the "live" filename is not an instruction to touch the live site. Alyy confirmed for r19 that "Live karoo" means staging only, so replacing live r18 always needs a separate explicit yes.
- The snapshot push rejects binaries in every staging: cheetah.webp in v23, rankio-seo-checklist.pdf in v23, v25 and r19, og-share.png in r19. The v23 page carries an inline base64 cheetah, so the hero is not empty despite the 404.
- The v25 ZIP only restyled the home page. Its service pages kept their old content, dashboard and sections, with only CSS links and a nav button added, so a service-page redesign needs a new ZIP. The three service subpages use a different header from the other nine pages, a dark pill bar with a hamburger, and the home hero blurb sits over the left edge of the cheetah image, both staged as-is.

## Full-website-view PDFs (2026-12-25)

- Alyy asked for the current ZIP and a full-website-view PDF after the v25 staging. The first PDF was built from the old live r18 site, not the current v25 staging, and Alyy corrected it in his words. The v25 PDF followed from the v25 staging only, 12 pages, 4.74 MB. When he then said the service pages still looked old, a hash-match against the live staging proved the captures were correct and the ZIP itself had not changed those pages.
- Headless Chrome could not load the live site through the egress proxy, returning a tunnel error while curl returned 200. Both PDFs were built by mirroring the site with wget, fetching two missing assets live with curl, serving the mirror on localhost, and capturing full pages with raw CDP at 1440px after a scroll-through and a 4 second settle.
- The desktop-view capture first ran in the device browser, which rendered at 672px mobile width and cannot resize. That run was discarded and redone in a desktop cloud browser at 1920px. The browser tool saves a full page as a print-style PDF, with the page split and the nav reading like a hamburger, which was disclosed in the delivery rather than presented as the site.

## v26 and v27 stagings and the v28 classic rebuild (2026-12-25)

- v26 and v27 were staged as-is in their own folders, live r18 untouched. Both ZIP READMEs said to replace live r18, which was not followed, because a README instruction is not an order to touch live. v26 changed all pages plus enh.css and enh.js, while v27 changed only the home page plus enh.css, enh.js and live.css. The og-share.png binary could not be pushed in either staging and 404s there, which affects only the social-share preview.
- Alyy then asked for an honest verdict on v26 and a full rebuild with creative freedom. The verdict from renders viewed directly was hero 8.5 out of 10 and the whole site 6.5 out of 10, not AI slop, creepy or overloaded, with the header audit pill back despite the double veto, the SEO hero clipped under the nav, a half-width dashboard with an empty void, plain bullet lists, a generic rhythm below the hero, a gold-band streak and the Growth plan not elevated.
- The v28 rebuild used the v27 base on 12 pages, since no contact page exists, though the brief said 13. It added classic.css linked last before the closing head tag on all 12 pages, removed the header pill everywhere, rebuilt the service heroes as 2-col editorial grids, turned the provides lists into gold-numeral cards, added numbered classical section kickers, flattened the gold CTA band, elevated the $749 Growth plan with a gold frame and RECOMMENDED badge, and fixed the mobile hero. It was verified at 1440, 980 and 390px with 206 internal hrefs and zero broken.
- The first classic.css link sat after the closing style tag, third in the cascade, and every tie-rule lost, crushing the provides lists into 745px tall cards with the SEO page at 5,597px. A CDP probe of computed styles and stylesheet order diagnosed it, and moving the link to immediately before the closing head tag on all 12 pages fixed it. The pre-move renders are stale evidence only.
- The scan-widget labels were absent in full-page CDP captures, which is a capture artifact and not a site defect. The scripted scroll-through never reached the widget because smooth scrolling lagged about 100px per step, and the capture viewport expansion fired the observer too late for the labels' delayed transitions. A direct jump-scroll probe showed the widget gets its on class and the label opacity goes from 0 to 1, so the widget works as designed in real browsing.
- An early link check reported 51 broken links, which was the checker's own bug from counting query strings. The corrected check with query strings stripped found 206 internal hrefs and zero broken.

## v28 classic and v27 removals and v28-glass staging (2026-12-26 to 2026-12-27)

- Alyy ordered the v28 classic staging removed because he did not like it. All 31 files were deleted and the link now returns 404, with live r18 untouched. When he then asked for the latest link, the v27 link was sent as the latest, and he corrected that the enhancement made by Iggy was the one to remove, so he ordered the second-last staging removed too, wanting the interface from before v27.
- The v27 deletion removed all 30 files, but one stalled approval left 9 pages live until a retry finished them, and the main page and SEO page were verified 404 at about 03:02 PKT. The two removals together asked for approval file by file, about 61 cards, and Alyy said to ask for approvals together, not again and again. The assistant promised one approval covering the whole folder first, and to say so upfront if the tool still forced one-by-one approvals.
- Alyy then sent the v28-glass ZIP with "Same yahi update karooo" and it was staged as-is in one approval at rankio-v28-glass-staging, live r18 untouched. The ZIP's og-share.png and checklist PDF were excluded because the snapshot push rejects binaries, which affects only the social-share preview. It became the latest staging and his verdict is pending.

## Standing caveats

- The locked hero's own contrast values (ivory on gold 2.58 to 2.79) and the 980px headline overlap are pre-existing r18 and intentionally untouched. Do not flag them as defects.
- Editorial and Royal Navy themes are both out. Do not re-pitch them unless Alyy reopens them.
