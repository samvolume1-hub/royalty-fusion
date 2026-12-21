-- Royalty Fusion portfolio foundation. Apply once to its dedicated Neon database.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL,
  url text NOT NULL,
  category text NOT NULL DEFAULT 'Platform',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT portfolio_projects_url_https CHECK (url ~ '^https://')
);
INSERT INTO portfolio_projects (slug, name, description, url, category, sort_order)
VALUES
 ('royalty-music-hub', 'ROYALTY MUSIC HUB', 'Music, artists and community.', 'https://royalty-music-hub-spotlight-preview.onrender.com', 'Music & Culture', 0),
 ('tizibane-social-media-app', 'TIZIBANE SOCIAL MEDIA APP', 'Social networking and digital connections.', 'https://tizibane-africa-next.onrender.com', 'Social', 1),
 ('visitme-app', 'VISITME APP', 'Profiles, people and connections.', 'https://visitme-7sy3.onrender.com', 'People & Profiles', 2),
 ('tizibane-business-world', 'TIZIBANE BUSINESS CONNECT', 'A World of Business Possibilities.', 'https://www.tizibane.com/#', 'Business', 3)
ON CONFLICT (slug) DO NOTHING;
CREATE INDEX IF NOT EXISTS portfolio_projects_visible_order_idx ON portfolio_projects (is_active, sort_order);
