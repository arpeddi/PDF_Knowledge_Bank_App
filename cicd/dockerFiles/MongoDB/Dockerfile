# ---- MongoDB Dockerfile ----
# Extends the official Mongo image so we can bake in an init script
# (creates the app database/user on first boot).
FROM mongo:7.0

# Optional: initialization script executed by the base image's
# entrypoint the first time the data directory is empty.
COPY init-mongo.js /docker-entrypoint-initdb.d/init-mongo.js

EXPOSE 27017

CMD ["mongod", "--bind_ip_all"]
