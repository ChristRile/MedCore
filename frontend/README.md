# Medcore frontend

See the [project setup guide](../README.md) for Django, PostgreSQL, Vite, routes and smoke tests. Run npm.cmd ci and npm.cmd run dev from this directory with the backend running. Use npm.cmd run lint and npm.cmd run build to verify changes.

## React structure

Use JavaScript and JSX. Shared imports use @/ for src, configured in vite.config.js and jsconfig.json.

- App.jsx mounts providers and router/AppRouter.jsx selects layouts and guards.
- router/ contains navigation and route definitions for each category. templates/ renders nested pages through Outlet.
- pages/guest/Auth/ contains the auth screen and its submission hook. pages/authenticated/ contains workspace screens.
- components/ groups shared atoms, molecules and organisms. theme/ and styles/ hold shared and feature CSS.
- contexts/ and hooks/ share the session. services/auth.service.js calls utils/http.js for JSON requests and CSRF.

Run npm.cmd test to build and run the Chrome routing tests with intercepted API responses. The separate smoke.mjs test requires the disposable database described in the root guide.

