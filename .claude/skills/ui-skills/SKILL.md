---
name: ui-skills
description: Route UI/design-engineering work through the UI Skills catalog (ui-skills.com, by ibelick) — a curated library of agent skills for UI polish, motion, layout, accessibility, frameworks and 3D. Use when building, polishing, auditing or animating any website or interface: first route to the smallest useful set of catalog skills, fetch their full text, then follow them.
---

# UI Skills (catalog router)

UI Skills (https://www.ui-skills.com) is a curated catalog of design-engineering skills for agents, accessed through its CLI. The skills themselves are NOT vendored locally — fetch the full text of the chosen skill on demand and follow it for that task. Installed at Alyy's order on 2026-12-06.

## Commands (verified working on this VM)

```bash
npx -y ui-skills categories                 # list all categories
npx -y ui-skills list --category <topic>     # list skills in a category (omit --category for all)
npx -y ui-skills start <topic>               # route by topic/stack/intent to a skill's full text
npx -y ui-skills get <author/skill-name>     # fetch one skill's full text, e.g. jakubkrehel/better-motion
```

First run downloads the package (slow, ~1–2 min); later runs are fast from the npx cache. The CLI is read-only — it prints skill content; it never modifies the project.

Categories seen: craft, motion, interaction, visual, performance, accessibility, layout, architecture, testing, debugging, code-quality, tooling, video, nextjs, nuxt, vue, react-native, threejs, remotion, swiftui, frameworks, shadcn-ui-development (run `categories` for the live list).

## Workflow

1. When a task involves UI design, polish, motion, layout or accessibility, pick the 1–3 most relevant categories and `list` them.
2. Choose the smallest useful set of skills for the exact job (the catalog's own rule: route by topic, stack and intent).
3. `get` each chosen skill and follow its instructions for the task, alongside the project's own locked design rules — project locks (brand, palette, user-approved constraints) always win over a catalog skill's defaults.
4. Notable entries: `jakubkrehel/better-motion` (exact duration/easing/scale values for motion), `jakubkrehel/better-ui`, `jakubkrehel/better-layout`, `jakubkrehel/better-accessibility`, `raphaelsalaja` (Disney animation principles for web), `emilkowalski` (motion audits), `ibelick` (routing + audits), `anthropics`/`pbakaus`/`bencium` (anti-generic frontend design), `wshobson` (microinteractions), `addyosmani` (frontend engineering).

## Notes

- `nextlevelbuilder/ui-ux-pro-max` appears in this catalog but is already installed locally at `~/workspace/custom-skills/ui-ux-pro-max/` — prefer the local copy (offline, searchable data files).
- The site also offers an MCP connection; the CLI route above is sufficient and already verified — do not add the MCP connector unless Alyy asks.
