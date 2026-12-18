# --- Builder stage ---------------------------------------------------------
# We run the build as the built-in `bun` user (uid 1000) so the resulting
# node_modules/.output trees aren't owned by root when copied across stages.
FROM oven/bun:1.4.5-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b AS builder
# WORKDIR creates /app owned by root by default: must chown before USER switch
# or bun install can't write node_modules.
USER root
RUN mkdir -p /app && chown bun:bun /app
WORKDIR /app
USER bun

# Dependency install layer first, so source changes don't bust the package cache.
# `--ignore-scripts`: no dependency's install script runs in the build (a
# compromised package can't execute code here); same as the sync-server and
# renderer images. The one script the app needs, the root `postinstall`
# (`nuxt prepare`), runs explicitly once the source is in.
# The repo is a Bun workspace (root app + shared, sync-server, renderer):
# every workspace manifest must be present for `--frozen-lockfile` to match
# the one lockfile, and `--filter markoto` installs the app's dependencies
# (devDependencies included: the build needs them) without the sync
# server's or the renderer's.
COPY --chown=bun:bun package.json bun.lock bunfig.toml ./
COPY --chown=bun:bun shared/package.json shared/
COPY --chown=bun:bun sync-server/package.json sync-server/
COPY --chown=bun:bun renderer/package.json renderer/
RUN bun install --frozen-lockfile --ignore-scripts --filter markoto

COPY --chown=bun:bun . .
RUN bun run postinstall && bun run build
# A release image must not contain the test-only routes (login shim, AI-tool
# exec): they're compiled in only with MARKOTO_TEST_BUILD=1, which this
# Dockerfile never sets. Fail the image build if one slipped in anyway.
RUN bun scripts/check-test-routes.ts --absent .output
# Operator CLIs. The runtime stage ships only the Nitro output: no
# scripts/ dir, no node_modules: so standalone scripts are bundled into
# single files (deps inlined) that run with the image's bun:
#   docker compose exec app bun cli/reembed-knowledge.js [--dry-run]
RUN bun build scripts/reembed-knowledge.ts --target=bun --outfile=cli/reembed-knowledge.js
RUN bun build scripts/reencrypt-secrets.ts --target=bun --outfile=cli/reencrypt-secrets.js
#   docker compose exec app bun cli/waitlist-launch-email.js --code <CODE> --expires <YYYY-MM-DD> [--dry-run]
RUN bun build scripts/waitlist-launch-email.ts --target=bun --outfile=cli/waitlist-launch-email.js
#   podman exec markoto-app-1 bun cli/cancel-sandbox-subscriptions.js   (staging DB reset only)
RUN bun build scripts/cancel-sandbox-subscriptions.ts --target=bun --outfile=cli/cancel-sandbox-subscriptions.js

# --- Runtime stage ---------------------------------------------------------
# Nitro's `bun` preset emits an output targeted at the Bun runtime: it
# traces via Bun's conditional exports, so packages like lib0 resolve to
# their `bun` export variants consistently. Running this output under
# Node would fail (module graph references Bun-only paths).
#
# Production command per https://bun.com/docs/guides/ecosystem/nuxt:
# `bun run ./.output/server/index.mjs`.
FROM oven/bun:1.4.5-alpine@sha256:da816670775f4c2b4e990b6b1847cf5540dcdc721a42033dd331ce7a88ba6a3b

USER root
# oven/bun rebuilds its images only on a Bun release, so the pinned base
# trails Alpine's security fixes (OpenSSL, BusyBox), which the image scan
# gates on. OS_PACKAGES_REFRESH (CI passes the build date) is the cache key
# of this layer: a cached `apk upgrade` would keep the old packages forever.
ARG OS_PACKAGES_REFRESH=
# hadolint ignore=DL3017
RUN apk upgrade --no-cache
RUN mkdir -p /app && chown bun:bun /app
WORKDIR /app
COPY --from=builder --chown=bun:bun /app/.output .output
# Drizzle migration files: applied at boot by server/plugins/db-migrate.ts.
# Path resolution uses process.cwd() (= /app), so the plugin reads ./drizzle.
COPY --from=builder --chown=bun:bun /app/drizzle ./drizzle
# Runtime-read source files that are NOT part of the Nitro .output bundle
# (fs reads aren't traced by Nitro's NFT, so they must be COPYed explicitly
# same rationale as drizzle/). Both are read via process.cwd():
#   - content/legal/*.md    → server/api/_internal/legal/[slug].get.ts
#   - shared/templates/...  → server/utils/documents/templateRenderer.ts
# Missing them 500s every /legal/* page and drops every template body.
COPY --from=builder --chown=bun:bun /app/content ./content
COPY --from=builder --chown=bun:bun /app/shared/templates/content ./shared/templates/content
# Bundled operator CLIs (see the builder stage).
COPY --from=builder --chown=bun:bun /app/cli ./cli

USER bun
EXPOSE 3000

# Routing liveness (/api/health/live): a wedged Postgres or Valkey
# connection surfaces as unhealthy, not just a live HTTP port; sync and the
# sidecars are not part of it (their restart must not mark the app down).
HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget -qO- --tries=1 --timeout=5 http://127.0.0.1:3000/api/health/live || exit 1

CMD ["bun", "run", ".output/server/index.mjs"]
