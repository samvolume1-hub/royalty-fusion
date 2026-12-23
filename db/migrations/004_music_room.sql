-- Fusion Music Room: native comments, pre-publication moderation and server-side rate limits.
CREATE TABLE IF NOT EXISTS fusion_music_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  video_id text NOT NULL,
  display_name varchar(40) NOT NULL,
  body varchar(1000) NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  moderation_category text,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  reviewed_by text,
  CONSTRAINT fusion_music_comments_body_nonempty CHECK (length(trim(body)) >= 2)
);
CREATE INDEX IF NOT EXISTS fusion_music_comments_public_idx ON fusion_music_comments (video_id, created_at DESC) WHERE status = 'approved';
CREATE INDEX IF NOT EXISTS fusion_music_comments_review_idx ON fusion_music_comments (created_at ASC) WHERE status = 'pending';
CREATE TABLE IF NOT EXISTS fusion_music_rate_limits (
  visitor_hash text PRIMARY KEY,
  window_started timestamptz NOT NULL DEFAULT now(),
  submission_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);
