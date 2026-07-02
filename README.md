# Employee Ledger — Angular Frontend

Standalone Angular 18 app that consumes the `EmployeeManagementAPI` backend. Runs as a separate app on its own port — no coupling to the backend project.

## Structure

```
src/app/
├── models/
│   └── employee.model.ts          — TypeScript interfaces matching backend DTOs
├── services/
│   └── employee.service.ts        — All HTTP calls to the API
├── components/
│   ├── employee-list/             — Main dashboard: roster table, stats, search/filter
│   └── employee-form/             — Add/Edit modal (reactive form)
├── app.component.ts               — Root shell
└── app.config.ts                  — HttpClient provider setup
src/environments/
├── environment.ts                 — Dev config (apiUrl: '/api', proxied)
└── environment.prod.ts            — Prod config
proxy.conf.json                    — Dev-only proxy: forwards /api calls to the backend
```

## Setup

### Prerequisites
- Node.js 18+ and npm
- The backend (`EmployeeManagementAPI`) running separately

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Point the proxy at your backend's actual port.**
   Open `proxy.conf.json` and check the `target` matches your backend's HTTPS port (find it in the backend's `Properties/launchSettings.json`, or from the URL Visual Studio opens when you run it — e.g. `https://localhost:56355`):
   ```json
   {
     "/api": {
       "target": "https://localhost:56355",
       "secure": false,
       "changeOrigin": true
     }
   }
   ```

3. **Run the backend first** (in Visual Studio, or `dotnet run` from the API project).

4. **Run the Angular app:**
   ```bash
   npm start
   ```
   This runs `ng serve --proxy-config proxy.conf.json`. Open **http://localhost:4200**.

That's it — the dashboard loads, calls `/api/employees` etc., and the dev server transparently proxies those calls to your backend. No CORS issues, no hardcoded backend URL in your code.

## Why a proxy instead of calling the backend URL directly?

Both work — the backend already has CORS enabled (`AllowAll`), so you *could* set `apiUrl` in `environment.ts` to `https://localhost:56355/api` and skip the proxy entirely. The proxy approach is generally preferred because:
- No hardcoded port in your source code (ports can change between machines/runs)
- No CORS preflight overhead
- Matches how you'd deploy in production (frontend and API often served from the same origin behind a reverse proxy)

## Building for production

```bash
npm run build
```
Output goes to `dist/employee-frontend/`. Deploy that folder to any static host (Netlify, Vercel, Azure Static Web Apps, or even the backend's own `wwwroot`). Update `environment.prod.ts` with your deployed API's URL first.

## Resume bullet point

> Built an Angular 18 SPA (standalone components, reactive forms, RxJS) consuming a custom ASP.NET Core Web API, with typed models mirroring backend DTOs and a dev proxy for CORS-free local development.
