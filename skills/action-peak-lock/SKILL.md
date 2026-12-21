# Action-Peak Lock Skill

## Purpose
Lock the strongest action moment of each shot to the nearest strong beat or cut point. Removes residual empty travel in gaming shorts.

## Workflow
1. Analyze motion energy + audio transient peaks per usable interval.
2. Identify peak-action timestamp inside each candidate shot.
3. Snap clip boundaries so the peak lands within 0.15s of a strong beat or scene cut.
4. Trim any remaining low-motion travel stretches shorter than the peak window.
5. Pack into 9:16 with brand-safe zones.

## Ready-to-apply
Call `studio_auto_edit` with `goal.actionPeakLock: true` and `goal.emptyTravelThreshold: 0.45`.

This skill is the primary concrete improvement requested by Linu (CEO).
