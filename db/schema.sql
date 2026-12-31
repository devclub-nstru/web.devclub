BEGIN;
CREATE TABLE IF NOT EXISTS club_login (
  digest text PRIMARY KEY,
  nonce text NOT NULL,
  verifier text NOT NULL,
  expires timestamptz NOT NULL DEFAULT now()+interval '5 minutes'
);
DROP TABLE IF EXISTS club_session;
CREATE TABLE IF NOT EXISTS club_kael_session (
  digest text PRIMARY KEY,
  subject text NOT NULL,
  email text NOT NULL,
  sid text,
  access_token text NOT NULL,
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
