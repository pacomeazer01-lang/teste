-- IA-003: historical references deliberately not FK constraints; existing authorized deletions must not be blocked.
-- The server validates current tenant, account, product, country and source before insertion; orphaned records are excluded from pending views.
CREATE TABLE IF NOT EXISTS cob_knowledge_gaps (
 fiche_id INTEGER NOT NULL,
 fingerprint TEXT NOT NULL CHECK(length(fingerprint)=64),
 source_question_id INTEGER NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('pending','covered')),
 created_at TEXT NOT NULL,
 updated_at TEXT NOT NULL,
 PRIMARY KEY(fiche_id,fingerprint)
);
CREATE INDEX IF NOT EXISTS cob_knowledge_gaps_pending_v2 ON cob_knowledge_gaps(state,fiche_id,source_question_id);