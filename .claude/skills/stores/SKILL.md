---
name: stores
description: Zustand persistent stores, version / migrate rules, and inventory scopes (infinite vs scenario inventory, collection and player profile stores). Use when adding or changing a store field, persisted settings, or code that reads inventory / collection / player profile.
---

## Persistent stores

- Add fields to a zustand store using `persist` + `persistStorage`, include them in `partialize`.
- The app is in production, so players have saved data: when the shape changes (field added, renamed, removed or reinterpreted) bump `version` and add a `migrate` step that maps every older shape to the new one with defaults for the new fields. A version bump without `migrate` makes zustand discard the whole saved state. Keep the old steps, never reset a store.
- Stores only hold / set data; limits and sorting live in the UI.

## Inventory scopes

- The infinite modes and the Scenario (quest) modes each have their own inventory, collection (pets, store effects) and player profile (improvements) stores, made by `createInventoryStore` / `createCollectionStore` / `createPlayerProfileStore` (`src/store/`) and picked with `getInventoryStore` / `getCollectionStore` / `getPlayerProfileStore(scope)` (`InventoryScope`, `src/constants/inventoryScopes.ts`; `getInventoryScopeByMode` for the game).
- Store / Inventory / Improvements screens read the scope from the `scope` route param once through `InventoryScopeProvider`, and their hooks use `useScopedInventoryStore` / `useScopedCollectionStore` / `useScopedPlayerProfileStore`; the game scene derives it from the mode.
- Never import `useInventoryStore`, `useCollectionStore` or `usePlayerProfileStore` directly in code that must follow the scope (achievements and infinite-only saves are the exception). Achievement stats (`food`, `enemies`, ...) live only in the infinite collection store.
