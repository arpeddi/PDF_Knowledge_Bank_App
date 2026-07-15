# ---- Build stage ----
FROM node:20-alpine AS build
WORKDIR /app

# Build-time API URL, baked into the static bundle by CRA
ARG REACT_APP_INGEST_API_URL=http://localhost:5001/ingest
ENV REACT_APP_INGEST_API_URL=${REACT_APP_INGEST_API_URL}

COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# ---- Serve stage ----
FROM nginx:1.27-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
