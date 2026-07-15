// Runs once on first container start (empty data dir) to bootstrap
// the application database and a scoped app user.
db = db.getSiblingDB("pdf_knowledge_bank");

db.createUser({
  user: "pdf_kb_app",
  pwd: "changeme", // override via secrets/env in real deployments
  roles: [{ role: "readWrite", db: "pdf_knowledge_bank" }],
});

db.createCollection("documents");
db.createCollection("metadata");
