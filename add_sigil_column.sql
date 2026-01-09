-- Add missing sigil_decal_id column to region_visual_profiles
ALTER TABLE region_visual_profiles 
ADD COLUMN IF NOT EXISTS sigil_decal_id TEXT;

SELECT 'Added sigil_decal_id to region_visual_profiles' as status;
