-- Apply before deploying 1017K authentication. Explicitly bind existing accounts by stable ID.
CREATE TABLE IF NOT EXISTS identity_binding (
    center_id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE
);
