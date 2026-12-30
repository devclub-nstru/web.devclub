BEGIN;
CREATE TABLE IF NOT EXISTS club_login (
  digest text PRIMARY KEY,
  nonce text NOT NULL,
  verifier text NOT NULL,
  expires timestamptz NOT NULL DEFAULT now()+interval '5 minutes'
);
CREATE TABLE IF NOT EXISTS club_session (
  digest text PRIMARY KEY,
  subject uuid NOT NULL,
  member uuid NOT NULL,
  sid uuid NOT NULL,
  environment uuid NOT NULL,
  expires timestamptz NOT NULL DEFAULT now()+interval '4 hours',
  last_seen timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS club_revision (
  version serial PRIMARY KEY,
  actor uuid NOT NULL,
  published timestamptz NOT NULL DEFAULT now(),
  changes jsonb NOT NULL CHECK(jsonb_typeof(changes)='object')
);
CREATE TABLE IF NOT EXISTS club_image (
  id uuid PRIMARY KEY,
  actor uuid NOT NULL,
  created timestamptz NOT NULL DEFAULT now(),
  bytes bytea NOT NULL CHECK(octet_length(bytes) BETWEEN 1 AND 4194304)
);
COMMIT;
