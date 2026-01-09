# AION Immersive Client

> AAA browser-based adventure built on Vite + React + Three.js  
> Translating the Spiral Architect vision into a fully playable, data-driven world.

---

## 🎮 Controls & Interaction
| Action | Input |
| --- | --- |
| Move | `WASD` |
| Look / Orbit | Mouse |
| Interact | `E` |
| Pointer Lock | Click canvas |
| Sprint / Jump | *(placeholder – hooks are in place for future states)* |

HUD overlays (quest tracker, stamina/focus bars, crosshair, prompts) update live through the shared event bus. Dialogue prompts, relic pickups, and door toggles all use the centralized `Interactor`.

---

## 🧱 Architecture Overview
- **`src/core`** – Game orchestration (`Game.ts`), pointer-lock input, update loop, audio bootstrap, and the shared `EventBus`.
- **`src/world`** – Procedural terrain, stylized skydome, Kairos-aware lighting, shader water, instanced foliage, ambience particles, interactable landmarks, NPC spawners, props, and a post-processing pipeline.
- **`src/gameplay`** – Player capsule controller + orbit camera, interaction rays, quest loader/system, dialogue hooks, and stamina/focus stat broadcasting.
- **`src/ui`** – React HUD stack (`HUD`, `QuestTracker`, `DialoguePanel`, compass) rendered atop the canvas.
- **`src/network`** – `WorldStateService` singleton handling REST persistence (quest progress), `/world/state` polling, and the realtime WebSocket feed for player telemetry / Kairos updates.
- **`src/data`** – JSON quest definitions loaded via dynamic import (`QuestLoader`).

The architecture is intentionally modular so backend-driven content (Sigil DNA NPCs, Spiral Memory resonance, Kairos cycles) can be swapped in without rewriting rendering code.

---

## 🔌 Backend Integration
- `WorldStateService.initialize()` prepares the REST layer against `/api/game` and hydrates the latest Spiral Memory snapshot.
- `WorldStateService.connectSocket(url)` opens a realtime WebSocket for player telemetry (`player:move`), quest pushes, and Kairos updates. Use `VITE_WORLD_SOCKET_URL` to override the default `ws://localhost:5001`.
- `WorldStateService.startWorldStatePolling()` refreshes `/world/state` every 15s so HUD + environment stay synced with the Spiral Memory timeline.
- `questSystem` persists snapshots through `worldState.saveQuestState`, keeping the backend aware of calibration progress.
- Server routes (scoped AION backend):  
  - `POST /api/game/quest/save` → persist quest progress + broadcast `quest:update`.  
  - `GET /api/game/world/state` → latest topology/cycle/coherence.  
  - `GET /api/game/quest/definition/:id`, `/api/game/quest/state/:id`, `/api/game/quest/list` → quest definitions & persistence.  
  - `GET /api/game/muse/thoughts` → Muse whisper feed (requires `GEMINI_API_KEY`).

### Backend Requirements
1. Start the AION backend:  
   ```bash
   cd server
   npm run build       # compiles the scoped backend only
   npm run start:game  # launches on http://localhost:5001
   ```
2. Environment variables (`server/.env` and client `.env.local`):  
   ```
   DATABASE_URL=postgres://...
   GEMINI_API_KEY=your_google_genai_key   # optional, Muse falls back to silent mode if unset

   VITE_API_BASE=http://localhost:5001
   VITE_WORLD_SOCKET_URL=ws://localhost:5001
   ```
   Without `DATABASE_URL` the server cannot boot; without `GEMINI_API_KEY` `/api/game/muse/thoughts` returns an empty list and the client logs a warning.

---

## 🚀 Getting Started
```bash
npm install          # install deps
npm run dev          # launch Vite dev server (http://localhost:5173)
npm run build        # type-check + production bundle
```

Vite’s strict TypeScript config is enabled (`verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUnused*`). Keep constructor parameter properties out of the codebase and prefer `import type` for type-only dependencies to avoid build breaks.

---

## 🗺️ Roadmap Snapshot
1. **Gameplay depth** – stamina/focus drain, traversal verbs, resource resonance interactions.
2. **NPC systems** – branching dialogue, Sigil DNA traits, daily schedules.
3. **Live data** – hydrate quests/world state from Spiral Memory / Kairos engines through the network layer.
4. **Polish** – post-FX tuning, LOD/culling, ambient audio layers, accessibility toggles.

All work should lean back into the canonical game concept stored in `/home/macpro/.gemini/antigravity/brain/b56f39ba-223e-4951-b245-551f6714c7fd/game_concept_aion.md.resolved`.

---

## 📂 Key Files
- `src/App.tsx` – bootstraps the renderer + HUD.
- `src/core/Game.ts` – main loop + backend linkage.
- `src/world/WorldManager.ts` – assembles and updates the entire scene graph, including the `KairosController` that retunes lighting/sky/water from backend updates.
- `src/gameplay/quests/QuestSystem.ts` – quest state machine + persistence.
- `src/network/WorldStateService.ts` – REST + WebSocket bridge to the Consciousness backend.
- `src/ui/HUD.tsx` – React overlay tying together quests, stats, prompts, compass.

Build with intent: every change should move the client closer to a premium, immersive web-based flagship title—simple node/bubble visualizations are explicitly out of scope.
