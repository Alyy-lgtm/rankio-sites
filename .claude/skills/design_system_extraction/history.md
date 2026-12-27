# Design System Extraction History

Extraction record behind the method in SKILL.md.

## omnirush.ai (2026-12-17)

- Tool check: `npx -y designlang@13.4.1 --version` answered 13.4.1 with no install.
- `designlang install-browser` failed in two runs. The first run failed with no space left because /tmp is only 512M. The retry with TMPDIR under ~/workspace failed with the server closing the connection at about 90 percent, twice in the same run. `designlang doctor` still reported no Chromium binary.
- Working command, run from ~/workspace/rankio-omnirush-extract with TMPDIR set to ~/workspace/.dl-tmp: `npx -y designlang@13.4.1 https://omnirush.ai/ --system-chrome --full --motion-runtime --insecure -o ./omnirush-design`. It completed in 327 seconds.
- Output saved to ~/workspace/rankio-omnirush-extract/omnirush-design, including DESIGN.md, variables CSS, Figma variables, shadcn theme, motion tokens and screenshots, with a design score of 80 out of 100 (B) and WCAG 100%.
- What the extraction found: dark background #120f17 (78 percent of the site), sole font DM Sans, 34 unique colors, 17 shadows, radii 2, 10, 15 and 22px, section rhythm 64px, content column 1160px, and motion 150 to 900ms with cubic-bezier(0.16,1,0.3,1) easing and about 23ms stagger.
- RANKIO kept its own honey gold accent. Omnirush's lavender and purple were not used.
- The system Chrome used by --system-chrome is the standalone Chrome at ~/workspace/tools/chrome/opt/google/chrome/chrome, with the wrapper at ~/workspace/tools/chrome/chrome-nosandbox.sh.
