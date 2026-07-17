# Black Tech Digital — Landing Page & Lead Infrastructure

Fast, SEO-optimized, tri-lingual (PT/EN/ES) landing page for **Black Tech Digital**'s
white-label SaaS products (Real Estate, Music School, Martial Arts School), with a
lightweight lead-capture API.

- **Frontend:** Angular (SSR) + Angular Material — Signal-based i18n, path-prefix
  routing (`/pt` `/en` `/es`), dark neon theme, Mobile-First.
- **Backend:** .NET 10 Minimal API — pragmatic Clean Architecture, notify-only
  lead capture (SMTP + webhook), rate-limited.
- **Infra:** Docker + Docker Compose + Nginx (reverse proxy, SSL via Let's Encrypt),
  deployed to a Hostinger VPS via GitHub Actions.

---

## Repository layout

```
├── frontend/            Angular SSR app  (Dockerfile → btd-web image)
├── backend/             .NET 10 API      (Dockerfile → btd-api image)
├── nginx/               Reverse proxy config (nginx.conf + templates/)
├── scripts/             init-letsencrypt.sh (one-time SSL bootstrap)
├── .github/workflows/   deploy.yml (CI/CD)
├── docker-compose.yml           Base topology (web + api + nginx + certbot)
├── docker-compose.prod.yml      Prod overrides (pull images, restart, healthchecks)
└── .env.example                 Copy to .env and fill in
```

---

## Local development

Prerequisites: Node 22+, .NET 10 SDK. (Docker optional for a full local stack.)

**Frontend**
```bash
cd frontend
npm ci
npm start                 # dev server at http://localhost:4200
```

**Backend**
```bash
cd backend
dotnet run --project src/BlackTech.Api    # http://localhost:5080 (see launchSettings)
```

The frontend dev config points `apiUrl` at `http://localhost:5080/api`.

**Run the tests**
```bash
dotnet test backend/BlackTech.sln
```

**Full stack via Docker (optional)**
```bash
cp .env.example .env      # set DOMAIN=localhost for a quick local run
docker compose up --build
```

---

## First-time VPS setup (once per server)

> Do this before the first CI deploy. Everything after is automated.

1. **Install Docker + Compose plugin** and open ports 80/443 in the firewall.

2. **Create a deploy SSH key** locally and authorise it on the VPS:
   ```bash
   ssh-keygen -t ed25519 -f btd_deploy -C "github-actions"
   ssh-copy-id -i btd_deploy.pub <user>@<vps-host>
   ```
   Put the **private** key in the `VPS_SSH_KEY` GitHub Secret.

3. **Clone the repo to the deploy path:**
   ```bash
   sudo mkdir -p /opt/blacktech && sudo chown "$USER" /opt/blacktech
   git clone https://github.com/<owner>/<repo>.git /opt/blacktech
   cd /opt/blacktech
   ```

4. **Create `.env`** (the CI deploy will overwrite it each run, but the SSL
   bootstrap needs it now):
   ```bash
   cp .env.example .env
   # Edit .env: set the real DOMAIN, DOCKERHUB_USERNAME, CERTBOT_EMAIL.
   ```

5. **Point DNS** A/AAAA records for `DOMAIN` (and `www`, if used) at the VPS IP.
   Certificate issuance fails until DNS resolves.

6. **Bootstrap SSL** (creates a temporary cert so Nginx can start, then issues
   the real Let's Encrypt certificate):
   ```bash
   sh scripts/init-letsencrypt.sh
   ```
   Tip: set `CERTBOT_STAGING=1` in `.env` first to test without hitting rate
   limits, then set it back to `0` and re-run.

The stack is now live. Subsequent deploys are handled by GitHub Actions.

---

## CI/CD pipeline (`.github/workflows/deploy.yml`)

On every push to `main` (or manual `workflow_dispatch`):

1. **Test** — `dotnet test` + `npm run build`. Fails the pipeline if either breaks.
2. **Build & Push** — builds `btd-web` and `btd-api`, tags `latest` + commit SHA,
   pushes to Docker Hub (with layer caching).
3. **Deploy** — SSHes to the VPS, `git reset --hard origin/main` (syncs compose /
   nginx / scripts), writes `.env` from secrets, `docker compose pull && up -d`,
   prunes old images, and verifies `/health`.

### Required GitHub Secrets

| Secret | Description |
|---|---|
| `DOCKERHUB_USERNAME` | Docker Hub account name |
| `DOCKERHUB_TOKEN` | Docker Hub **access token** (not password) |
| `VPS_HOST` | VPS IP / hostname |
| `VPS_USER` | SSH user |
| `VPS_SSH_KEY` | Private SSH deploy key (PEM) |
| `VPS_SSH_PORT` | SSH port (use `22` if unsure) |
| `DOMAIN` | Public domain, no scheme (e.g. `blacktech.digital`) |
| `CERTBOT_EMAIL` | Let's Encrypt notification email |
| `SMTP_ENABLED` … `SMTP_TO_ADDRESS` | SMTP lead-notification settings |
| `WEBHOOK_ENABLED`, `WEBHOOK_URL` | Webhook lead-notification settings |

### Rollback

Images are tagged by commit SHA. To roll back, re-run the workflow at an earlier
commit, or on the VPS:
```bash
cd /opt/blacktech
IMAGE_TAG=<previous-sha> docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

---

## Notes

- Lead notifications are **notify-only** (no database). Enable SMTP and/or the
  webhook channel via secrets; the API delivers a lead if **any** enabled channel
  succeeds.
- The lead endpoint is rate-limited (5/min) and protected by a honeypot field.
- `.env` is never committed; it is generated on the server from GitHub Secrets.
