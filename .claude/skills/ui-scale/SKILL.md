---
name: ui-scale
description: Tablet UI scaling - UiScaleView, useUiWindowDimensions, converting window coordinates and safe-area insets, control hit rects. Use when building or laying out screens, modals, tooltips, overlays or HUD, or measuring views.
---

- UI is designed for a ~400 px tall phone screen and scaled up on taller screens, capped so the virtual width stays ≥ 840 px (`getUiScale` in `react-game-engine/src/ui/uiScale.ts`, 1–1.8).
- `UiScaleView` lays its children out on that virtual screen and scales it with a transform. `ScreenBackground`, blocking `Modal`s, `Tooltip`, the game overlays in `GameScene` and `GameHud` are already wrapped, so styles stay in phone px.
- Inside them read the window size with `useUiWindowDimensions()` (not `useWindowDimensions`) and divide window coordinates (`measureInWindow`, safe-area insets) by its `scale`.
- The Skia world is never scaled; control hit-testing maps the HUD rects back to screen px with `getControlHitRect`.
- UI animation: RN `Animated` with `useNativeDriver: true` (opacity / transform only). No Reanimated outside menu drag and drop.
