# External Integrations

**Analysis Date:** 2026-05-10

## APIs & External Services

**Font Service:**
- Google Fonts
  - What it's used for: Typography assets (Inter, Montserrat, Roboto Mono)
  - SDK/Client: None (CSS preload and import)
  - Auth: None required
  - Location: `index.html` (lines 7-9)

**No other external API integrations detected.**

## Data Storage

**Databases:**
- None - This is a static design token showcase application

**File Storage:**
- Local filesystem only
- SVG assets stored in `src/assets/` directory
- No cloud storage integration

**Caching:**
- None configured
- Browser default caching only

## Authentication & Identity

**Auth Provider:**
- None - No authentication required
- Application is publicly accessible with no user accounts

## Monitoring & Observability

**Error Tracking:**
- None configured

**Logs:**
- Console logging only (development)
- No logging framework or service integration

**Analytics:**
- None detected

## CI/CD & Deployment

**Hosting:**
- Not configured - No deployment platform specified
- Application is designed for static hosting

**CI Pipeline:**
- None detected - No GitHub Actions, GitLab CI, or similar

**Deployment Target:**
- Static file hosting (Vite build output to `dist/` directory)

## Environment Configuration

**Required env vars:**
- None required

**Secrets location:**
- No secrets required for this application

## Webhooks & Callbacks

**Incoming:**
- None

**Outgoing:**
- None

## Third-Party Libraries Summary

**From npm (production):**
- react 19.2.5
- react-dom 19.2.5

**From npm (development):**
- vite 8.0.10
- typescript 6.0.2
- @vitejs/plugin-react 6.0.1
- @rolldown/plugin-babel 0.2.3
- @babel/core 7.29.0
- babel-plugin-react-compiler 1.0.0
- eslint 10.2.1
- typescript-eslint 8.58.2
- eslint-plugin-react-hooks 7.1.1
- eslint-plugin-react-refresh 0.5.2
- globals 17.5.0
- @types/node 24.12.2
- @types/react 19.2.14
- @types/react-dom 19.2.3

## External Resources

**CDN Resources (loaded via `<link>`):**
- `https://fonts.googleapis.com` - Font stylesheets
- `https://fonts.gstatic.com` - Font files

**No other external CDN resources detected.**

---

*Integration audit: 2026-05-10*
