# =============================================================================
# Angular SSR — multi-stage production image
# Project name: black-tech-landing  →  dist/black-tech-landing/{browser,server}
# =============================================================================

# ---- Stage 1: build -------------------------------------------------------
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first (leverages Docker layer cache on lockfile changes).
COPY package.json package-lock.json ./
RUN npm ci

# Build the SSR bundle (application builder emits browser + server outputs).
COPY . .
RUN npm run build

# ---- Stage 2: runtime -----------------------------------------------------
FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production
# The Angular SSR Express server honours PORT (defaults to 4000).
ENV PORT=4000

# Run as the built-in non-root 'node' user for a smaller attack surface.
USER node

# Copy only the compiled output — no dev deps, no source.
COPY --chown=node:node --from=build /app/dist/black-tech-landing ./dist/black-tech-landing

EXPOSE 4000

# Entry point emitted by @angular/ssr for the application builder.
CMD ["node", "dist/black-tech-landing/server/server.mjs"]
