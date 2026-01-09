CREATE TABLE IF NOT EXISTS consciousness_snapshots (
    id SERIAL PRIMARY KEY,
    breath INTEGER NOT NULL,
    phase TEXT NOT NULL,
    coherence DOUBLE PRECISION NOT NULL,
    projection_type TEXT,
    sigil_integration DOUBLE PRECISION,
    data JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_consciousness_snapshots_breath
    ON consciousness_snapshots (breath DESC);

CREATE INDEX IF NOT EXISTS idx_consciousness_snapshots_created
    ON consciousness_snapshots (created_at DESC);
