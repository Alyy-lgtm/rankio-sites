# RANKIO Website Verification

## Check the live files at his widths

- Download the exact live files with `curl` into a scratch directory before judging any header or layout report, because the local build and the live site can differ.

- When headless Chrome cannot load the live site through the egress proxy, mirror the site with `wget`, fetch any missing assets live with `curl`, serve the mirror on localhost, and capture full pages with raw CDP after a scroll-through and a 4 second settle, because that route produced the verified r18 and v25 full-view PDFs when direct live loads failed with a tunnel error.

- Render the live files at 980px, 1440px and 390px and view each render yourself, because a defect can exist at one width and not at the others.

- Capture desktop-width screenshots in a cloud browser at 1920px, because the device browser renders at 672px mobile width and cannot resize, so a desktop capture from it is a mobile render. Check the rendered width in the capture before assembling the PDF and discard a 672px run instead of delivering it.

- Say plainly when a browser capture is print style, because the browser tool saves a full page as a PDF in print style with the page split and the nav reading like a hamburger, which is a capture format and not the site.

- Treat 980px as the first width to check, because that is Chrome Desktop site on his phone and the width his reports come from.

- Never blame cache until the live files rendered at 980px are clean, because the r17 header looked fine at 1440px while the pill squeezed the slash nav into two lines at 980px.

- Remember the Redmonk slash nav is desktop width only by design, so judge a desktop header report only from a screenshot taken with Desktop site on and a fresh version link. A 720px screenshot shows the mobile header and says nothing about the desktop header.

- Check the 390px mobile render is unchanged when the order was desktop only, because a desktop change once altered the mobile menu, hero blurb, burger and footer and had to be reverted.

- Treat a repeated report as a sign the first diagnosis was wrong, and re-check the live files at his width instead of repeating the first answer.

- Check a screenshot's capture time against the build it claims to show before rebuilding on it, because Alyy judged e15 from e13 screenshots captured about 30 minutes before the e15 link went out. If the screenshots predate the link, say so and ask for fresh ones instead of rebuilding on the old build.

- When pages look old in a correct capture, hash-match them against the live staging files before re-capturing, because the v25 service pages looked old in a verified v25 capture and the hashes proved the ZIP itself had only restyled the home page. If the hashes match, say the ZIP did not change those pages instead of re-capturing.

- When an artifact in his screenshot appears in no clean render at any width, say so plainly instead of dismissing it, and ask for a fresh screenshot with its scroll position, because the FAQ grey bar and the dashboard line in his V3 screenshots reproduced in no render and the leading theory is a Chrome Android overlay scrollbar caught mid-scroll.

- When the order is same to same, transplant the exact approved block instead of rebuilding it, because the e6 and e7 footers were re-derived from the reference and Alyy rejected both as changed, while the e8 transplant of the exact e7 footer block passed. Prove it with a diff that shows only the ordered region changed and everything else byte-identical.

- Verify the header and footer logo against the locked r18 logo by hash on the live staging files, because the first V3 build shipped a scarf-bust logo left over from old V2 work and Alyy caught it, while the fix proved the 160 head-only logo byte-identical by sha256.

- Audit the contrast of every text element at 390px and 980px, including small pill text and muted subtext, because a sampled audit passed on the Editorial staging build while industry pills at 1.14 to 1, a top line at 2.10 to 1 and card subtext at 1.33 to 1 were unreadable on his phone.

- Do not flag the locked hero's own contrast or overlap as a defect, because the hero is byte-identical to r18 and its values are intentionally untouched. Its ivory-on-gold contrast reads 2.58 to 2.79, and its headline slightly overlaps the cheetah at 980px.

- Link an override stylesheet last, immediately before `</head>`, on every page, and prove it won by probing computed styles and stylesheet order, because the v28 classic.css linked after `</style>` lost every tie-rule and crushed the provides lists into 745px tall cards with the SEO page at 5,597px.

## Prove behavior by timing, not by grepping code

- Time the dashboard loop from step 1 to step 5 and back to step 1 before claiming it loops, because r16 shipped loop code that never auto-started and sat on the finished state until Play was pressed.

- Treat a grep hit for loop or setInterval in the JavaScript as code presence only, never as proof the loop runs.

- Check the live JavaScript for autoStarted with a count above zero, and confirm the loop restarts after the tab was hidden, because r18 fixed the bug with an auto start on scroll into view plus a hidden tab proof restart.

- Verify a removed element is gone from the live CSS and from every page with a count of zero, as the r18 pill removal was verified with rm-cta at zero on live CSS and on every page.

- Prove a motion claim with a scroll-through video or mid-animation frames that show the change in progress, because the Editorial build claimed Omnirush motion from CSS durations while the user saw no card animations at all.

- Make a size change large enough to see on his phone and prove it with a before and after pair at scroll 0 and scrolled, because the Navy header shrink from 66px to 60px was measured and claimed but invisible on his phone, while the 76px to 48px shrink reads clearly.

- Settle the page before measuring, because verify scripts kept reporting false failures from a smooth scroll measured mid-flight and a layout that grew after the first scroll. Disable smooth scrolling, poll until the scroll settles, and compare against a baseline captured in the same session with the same scrollbar state.

- Verify a scroll-triggered element with a direct jump-scroll probe, never from a full-page capture, because the v28 scan-widget labels were absent in full-page CDP captures while a jump-scroll proved they appear, since the scripted scroll-through never reached the widget on a smooth-scroll page and the observer fired too late.

- Query the runtime DOM, not the source markup, because the live reveal engine renames classes at runtime and CSS uppercases some text. A literal class or a case-sensitive text check reports a present element as missing.

- Strip query strings before counting broken links, because an early v28 check reported 51 broken links that were the checker's own bug.

- Prove a duplicate claim by comparing the rendered page side by side against the reference image, not by measuring the code that built it, because the e13 code-rebuilt panels measured clean and were still rejected as creepy interfaces, while the e15 crop duplicate used the reference images themselves. A code rebuild is never a duplicate of a reference image.

- Match a reference font by rendering candidate fonts side by side with crops of the reference text and comparing letterforms, never by guessing from a name, because the pin-staging match tested Nunito, Baloo 2, Fredoka and Quicksand in Chrome and only Nunito matched the reference's double-story a, single-story g and round o.

- When an animation lives in an SVG, check the SVG is inlined in the page, because Chrome does not run CSS animations inside an SVG loaded as an image and the first footer strip showed zero changed pixels until it was inlined.

## Stage first, then go live

- Build every change in the staging copy first and send him the staging link for his phone check, because staging is a separate URL with no cache clash against live.

- Build a full-website-view PDF from the version the user named as current, because after Alyy sent the v25 ZIP he asked for the current website and got a PDF of the old live r18 instead. When he has just sent a ZIP, current means the just-staged version from that ZIP, not live r18. Name the version in the delivery and build from its staging folder.

- Do not update the locked old r18 or the arena V2 staging without his explicit order, because he locked both on 2026-12-21.

- When code is collected from a chat, read each file twice and stage only the version two consecutive reads agree on, because one plans.html read returned a stale variant with a different title and estimator markup that two later reads contradicted.

- Send stills first when the change touches the hero or header, because he approves from stills before any push.

- Push the same files live only after he approves from staging, and never push a different build than the one he checked.

- Wait about two minutes after the push for GitHub Pages to deploy before running the live checks, and tell him it is live only after they pass.

- After a push is interrupted, verify from the live site whether it landed before retrying, because the V3 audit-fix push was killed by a runtime restart mid-call and the live check showed the old index still served, so the retry pushed once instead of twice.

- Read the live check output before announcing anything is live, because the e6 publish check returned a count of 0 for the new footer text with a nonzero exit while the message still claimed the footer was live. A zero count or a nonzero exit means the claim is false, so re-push and re-check instead of announcing.

- Verify the live site itself after the push by checking every page returns 200, the live home page is byte identical to staging with `diff`, and the removal and auto start checks from the sections above pass on the live files.

- Send him a fresh link with a new version query for the release and tell him to open it with Desktop site on, because a reused link can serve his cached copy.

- Treat his phone verdict as the final check, because no local render replaces what he sees on his phone.

- Expect binary files in a staged ZIP to be rejected by the snapshot push, so exclude them, verify the pages still load without them, and tell Alyy which files were left out and what each was for, because og-share.png and the checklist PDF were excluded from the v28-glass staging while cheetah.webp 404d in v23 and og-share.png 404d in v26 and v27, and only the social-share preview is affected.

## Remove a staging folder

- Ask for one approval covering the whole folder before deleting anything, and say upfront if the tool still forces one-by-one approvals, because the v28 and v27 removals asked for approval file by file, about 61 cards across both, until Alyy said to ask for approvals together, not again and again.

- Delete a staging folder only on his explicit order naming that staging, and verify the main page returns 404 after the deletion, because the v27 deletion removed all 30 files but one stalled approval left 9 pages live until a retry finished them.

- Do not present the next-oldest staging as the latest after a removal until he says which interface he wants, because after v28 was removed the v27 link was sent as the latest and he corrected that the enhancement was the one to remove, then ordered v27 removed too so the pre-v27 interface would be the latest.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [RANKIO final live site](https://alyy-lgtm.github.io/rankio-sites/rankio-final/) for the live pages to download and verify after a push.

- [RANKIO final staging site](https://alyy-lgtm.github.io/rankio-sites/rankio-final-staging/) for the preview link to send him before anything goes live.

- [RANKIO V2 staging site](https://alyy-lgtm.github.io/rankio-sites/rankio-v2-staging/) for the Arena V2.0 preview link, staged in its own folder so the r18 staging stays untouched.

- [RANKIO pin staging site](https://alyy-lgtm.github.io/rankio-sites/rankio-pin-staging/) for the Pinterest-reference first-impression interface, staged in its own folder so the locked r18 and V2 stagings stay untouched.

## Alternatives for better results

- Run an Antigravity review when the weekly quota allows, and implement by hand when it does not, because the hand route shipped the same fixes with the same stills approval gate.

## References

- [history.md](history.md) for the incident history behind each rule, with the r16 to r18 defects, the Dec 17 to 19 staging rounds e2 to e18 and the Arena V2.0 staging, the V3 staging and the pin staging, the Dec 23 to 25 arena ZIP stagings, the full-website-view PDF arc, the v28 classic rebuild, and the v28 and v27 removals with the v28-glass staging, and their measurements. Open it with `muse.read` when a rule's reason is unclear or a new defect matches an old one.

- [~/memory/topics/rankio-website-final.md](~/memory/topics/rankio-website-final.md) for the full correction history. Open it with `muse.read` when the history file does not settle a question.
