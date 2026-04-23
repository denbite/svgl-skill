# svgl-skill

A brand logo SVG finder skill for AI agents, powered by [svgl.app](https://svgl.app).

## What this is

AI agents hallucinate SVG images when asked to create UIs. This skill gives any compatible agent a live, accurate lookup table of 500+ brand logo SVGs so they use real assets instead of generating broken or incorrect ones.

## Without this skill vs. with this skill

> 💬 **User:** `add "Google Chrome" and "Apple" logos on the Home page`

<table>
<thead>
<tr>
<th width="50%">❌ Without the skill</th>
<th width="50%">✅ With the skill</th>
</tr>
</thead>
<tbody>
<tr>
<td>

> 🤖 **Agent:** No Chrome or Apple logos exist yet. I'll create SVG files for both and add them to the home page.

<img src="images/before.jpg" alt="Agent hallucinating SVG logos without the skill" />

</td>
<td>

> 🤖 **Agent:** Found both logos. Let me read the home page first. Added both logos to `src/pages/index.ts` in a new row below the existing logos.

<img src="images/after.jpg" alt="Agent correctly using real logo URLs with the skill" />

</td>
</tr>
</tbody>
</table>

## Installation

```bash
npx skills add github:denbite/svgl-skill --skill find-svgl-logo
```

## How it stays fresh

A GitHub Actions workflow runs every weekday at 08:00 UTC, fetches the latest data from `https://api.svgl.app`, regenerates `SKILL.md`, and commits any changes automatically.

## Supported agents

Works with any agent that supports the [agentskills.io](https://agentskills.io) open standard — Claude Code, Cursor, Codex, Copilot, and more.
