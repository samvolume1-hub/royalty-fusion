-- Persistent public portfolio presentation preference.
CREATE TABLE IF NOT EXISTS portfolio_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  layout text NOT NULL DEFAULT 'grid' CHECK (layout IN ('grid', 'list', 'compact')),
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO portfolio_settings (id, layout)
VALUES (1, 'grid')
ON CONFLICT (id) DO NOTHING;
