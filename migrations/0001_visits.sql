CREATE TABLE IF NOT EXISTS visit_rooms (
  code TEXT PRIMARY KEY NOT NULL CHECK (length(code)=8 AND code NOT GLOB '*[^0-9]*'),
  version INTEGER NOT NULL CHECK (version > 0),
  state TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS visit_rooms_expiry ON visit_rooms(expires_at);
