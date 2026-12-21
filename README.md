# Thedeeps Autoediting Bot

Premium dark AI auto-editing studio for **TheDeep's Gaming Content Studio**.

Local-first video editor designed for AI agents and creators. Extends concepts from open-source studios like [ai-edit-studio](https://github.com/laaielichter/Ai-edit-studio) with gaming-focused optimizations, brand-aware controls, and advanced pacing for high-retention gaming content.

**Branding**: Parrot green `#39FF14`, neon orange `#FF6700`, near-black green `#0A0E0B`, paper text `#E8F5E4`. Square play/edit glyph mark. CEO: Linu.

## Core Improvements Implemented

- **Action-Peak Lock**: Automatically detects peak motion energy + audio transient per shot and locks the strongest action moment to the nearest strong beat or cut point before packing shorts. Eliminates early/late cuts.
- **Empty Travel Removal in Shorts**: Aggressive detection of low-value movement (walking, camera reposition, setup) after dead-air removal. Uses motion + loudness + scene-change thresholds tuned for gaming footage.
- **Logo Burn-in Control**: Brand logo (from `studio_brand`) can be suppressed, faded, or repositioned on a per-segment basis. No permanent burn-in across action sections.
- **Enhanced Review-Tab Script**: Prioritized, timeline-synced review notes. Issues ranked by impact on retention (timing, empty travel, sync, contrast). Suggested fixes are ready-to-apply operations.
- **Timed Text / Voice / Sound Sync**: Captions, VO cues, and SFX are locked to audio peaks and motion events. Drift after speed ramps or beat-sync is automatically corrected.
- **Memory Limits Optimization**: Streaming analysis for long sources, reduced peak memory on high-res gaming footage, smarter clip limits with automatic proxy generation for heavy projects.

## Skills (Agent Workflows)

| Skill | Purpose |
|-------|---------|
| `/action-peak-lock` | Apply peak-action locking + empty-travel trim for gaming shorts |
| `/gaming-short` | Hook-first gaming short with brand controls and sync |
| `/logo-control` | Manage logo visibility, position, and burn-in per segment |
| `/review-priority` | Generate prioritized review notes with ready fixes |
| `/sync-text-voice-sfx` | Lock timed text, voice, and sound effects |

## Quick Start

```bash
# As MCP server (Claude Code, Cursor, Claude Desktop, Codex)
claude mcp add thedeeps-autoediting-bot -- npx -y thedeeps-autoediting-bot

# Or local
npm install -g thedeeps-autoediting-bot
thedeeps-autoediting-bot serve
```

Footage never leaves your machine. Originals are read-only.

## Architecture

- Node.js + FFmpeg (local)
- MCP tools for agents
- Non-destructive timeline
- Director mode with auto-fix loop
- Brand kits with logo control
- Gaming-tuned motion/loudness analysis

## License

MIT — built for TheDeep's Gaming Content Studio.
