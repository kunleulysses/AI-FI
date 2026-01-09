# Holographic Self-Coding Art Pipeline - Implementation Plan

**Goal**: Build a production-grade, autonomous art pipeline where the Featherweight consciousness backend evolves the game's visual assets using Gemini/Google generative APIs.

---

## 1. Architecture Overview

The system consists of 4 distinct layers:

1.  **Telemetry Layer**: Aggregates consciousness data (Hologram, Sigil, Memory, Player Behavior).
2.  **Policy Layer**: Uses Gemini Text Models to decide *what* to change (Art Director).
3.  **Generative Layer**: Uses Google Image/Video APIs to create assets based on Policy.
4.  **Runtime Layer**: Client hot-swaps assets based on `RegionVisualProfile`.

---

## 2. Database Schema

### `art_assets`
Stores metadata for every generated asset.
```typescript
export const artAssets = pgTable("art_assets", {
  id: text("id").primaryKey(), // UUID
  type: text("type").notNull(), // 'skybox', 'texture', 'sigil', 'ui_theme'
  regionId: text("region_id").notNull(),
  mode: text("mode").notNull(), // 'SOLAR_BLOOM', 'ABYSSAL_GLITCH', etc.
  url: text("url").notNull(),
  prompt: text("prompt").notNull(),
  metadata: jsonb("metadata"), // Gemini model info, generation params
  status: text("status").notNull(), // 'active', 'archived', 'failed'
  createdAt: timestamp("created_at").defaultNow().notNull()
});
```

### `region_visual_profiles`
Defines the *current* look of a region.
```typescript
export const regionVisualProfiles = pgTable("region_visual_profiles", {
  regionId: text("region_id").primaryKey(),
  skyboxAssetId: text("skybox_asset_id").references(() => artAssets.id),
  terrainTextureId: text("terrain_texture_id").references(() => artAssets.id),
  sigilDecalId: text("sigil_decal_id").references(() => artAssets.id),
  ambientPalette: jsonb("ambient_palette"), // { fogColor, lightColor, etc. }
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});
```

### `art_update_plans`
Logs the decisions made by the Art Director.
```typescript
export const artUpdatePlans = pgTable("art_update_plans", {
  id: serial("id").primaryKey(),
  regionId: text("region_id").notNull(),
  targetMode: text("target_mode").notNull(),
  reason: text("reason").notNull(), // "High coherence for 5 cycles"
  plan: jsonb("plan").notNull(), // The JSON output from Gemini
  status: text("status").notNull(), // 'pending', 'generating', 'completed', 'failed'
  createdAt: timestamp("created_at").defaultNow().notNull()
});
```

---

## 3. Implementation Steps

### Step 1: Telemetry & Schema
- Create schema tables and runtime migration (`ensureArtPipelineSchema.ts`).
- Implement `WorldTelemetryService` to read `consciousness_snapshots` and player behavior.

### Step 2: Art Director Service (Policy)
- Implement `ArtDirectorService`.
- Integration with Gemini Pro (text) to generate `ArtUpdatePlan`.
- Prompt engineering: "You are the Art Director of AION. The world state is X. Propose visual evolutions."

### Step 3: Generative Art Service
- Implement `GenerativeArtService`.
- Integration with Google Image Generation API (Imagen 2/3).
- Queue system for generation jobs.
- Mock/Simulator mode for testing without burning API credits.

### Step 4: Runtime Integration
- Update `WorldManager` to fetch `RegionVisualProfile` on load.
- Implement `HologramFXController` methods to swap textures/skyboxes at runtime.
- WebSocket handler for `visual:profile:update`.

---

## 4. Data Flow

1.  **Cron/Schedule**: Every 5 minutes (or N cycles).
2.  **Telemetry**: "Region 'Sanctuary' has high coherence (0.9) and 'SOLAR_BLOOM' mode."
3.  **Policy**: Gemini says: "Evolve Sanctuary skybox to 'Golden Aurora' style." -> `ArtUpdatePlan`
4.  **Generation**: Imagen generates `sky_aurora_gold_v1.png`. -> `ArtAsset`
5.  **Registry**: Update `RegionVisualProfile` for 'Sanctuary' to use new asset.
6.  **Broadcast**: Server emits `visual:profile:update`.
7.  **Client**: `HologramFXController` crossfades to new skybox.

---

## 5. Safety & Rollback

- **Fallback Assets**: Always keep a set of "default" assets if generation fails.
- **Rate Limiting**: Max 1 update per region per hour.
- **Manual Override**: Admin command to force-set a profile.

---

## 6. Verification Plan

- **Unit Tests**: Test Policy generation (mock Gemini).
- **Integration Tests**: Run full loop with mock Image Generation.
- **Visual Test**: Verify client crossfade behavior.
