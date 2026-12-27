# Design System Extraction

## Extract a live site with Designlang

- Run `npx -y designlang@13.4.1 --version` first to confirm the tool answers, because it runs through npx with no separate install.

- Run the extraction from a folder under ~/workspace with TMPDIR set under ~/workspace, because /tmp is only 512M and a large download fails there with no space left.

- Pass --system-chrome and skip install-browser, because install-browser fails on this VM. The two failure modes are recorded in history.md beside this file.

- Run the full extraction with `npx -y designlang@13.4.1 <url> --system-chrome --full --motion-runtime --insecure -o ./<name>-design`, and allow about five minutes, because the omnirush.ai extraction took 327 seconds.

- Read the DESIGN.md file and the variables CSS first, then the motion tokens, because those three hold the colours, fonts, spacing, shadows and motion durations the build needs.

- Read the extracted token files as data and apply their values by hand in your own files.

## Apply the tokens to the user's site

- Keep the user's own accent, hero, copy and content, and take only the design language, because the brief is same-to-same design, not a copy of the source site.

- Never copy the source site's logo, name, copy, images or brand colours into the user's site.

- Check the extracted motion values against the user's own site before applying them, because durations and easing that fit a dark editorial page may not fit a light one.

- Send the applied design to staging for the user's phone check before going live, because extraction proves the tokens exist, not that they look right on the user's pages.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Websites

- [Designlang](https://designlang.app/) for the tool's flags and output list. Carry the target site URL into the extraction command and verify the design score and token files in the output folder.

## Alternatives for better results

- Search the 21st Dev component catalog when the user wants one ready-made component instead of a whole site's design system, because a catalog search is faster than a full extraction.

- Read the target site's own CSS by hand when only a few values are needed, because a full extraction takes about five minutes.

## References

- [history.md](history.md) for the extraction record behind the method, with the commands run, the install-browser failures and the full omnirush.ai output inventory. Open it with `muse.read` when the extraction fails or a flag's behavior is unclear.

- [~/memory/topics/rankio-website-final.md](~/memory/topics/rankio-website-final.md) for the RANKIO enhancement the extraction served. Open it with `muse.read` when the context of the first extraction matters.
