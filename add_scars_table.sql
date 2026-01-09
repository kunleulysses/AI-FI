-- Create world_scars table for persistent reactive geometry
CREATE TABLE IF NOT EXISTS world_scars (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region_id TEXT NOT NULL,
    location JSONB NOT NULL, -- {x, y, z}
    type TEXT NOT NULL, -- 'chrome_bleed', 'abyssal_burn', 'sigil_etch'
    severity DOUBLE PRECISION NOT NULL DEFAULT 0.5,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP WITH TIME ZONE
);

-- Index for fast region lookups
CREATE INDEX IF NOT EXISTS idx_world_scars_region ON world_scars(region_id);

SELECT 'Created world_scars table' as status;
