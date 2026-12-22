-- Editable per-platform brand emblems and carousel media for Royalty Fusion.
ALTER TABLE portfolio_projects
  ADD COLUMN IF NOT EXISTS logo_url text,
  ADD COLUMN IF NOT EXISTS carousel_images jsonb NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE portfolio_projects
  ADD CONSTRAINT portfolio_projects_carousel_images_array
  CHECK (jsonb_typeof(carousel_images) = 'array');
