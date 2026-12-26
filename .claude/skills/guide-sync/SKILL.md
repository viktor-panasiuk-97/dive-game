---
name: guide-sync
description: Keeping the How to play guide (src/app/guide.tsx, GuideTabs) in sync with the game. Use after any player-visible change in src/game - new / changed / removed object, enemy, pickup, effect, scoring or coin rule, damage, health, physics or game mode.
---

- Any change in `src/game/` that players can notice must also update the Guide screen: `src/app/guide.tsx`, tabs in `src/components/GuideTabs/` (`BasicsGuide`, `CoinsGuide`, `ModesGuide`, `ObjectsGuide` with its list in `objects.ts`).
- Update its texts in every locale (`i18n` skill, or the `translator` agent).
- Show numbers from the game constants (e.g. `ENEMY`, `MUSHROOM` in `physics.ts`), not hard-coded copies, so the guide can't go stale.
