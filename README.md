# Medcore

The [Medcore Figma design](https://www.figma.com/design/bDbchVab830CeR73eEAGGh/Medcore-%E2%80%94-Hospital-Management-System?node-id=0-1) is the visual reference for the authentication screens and portal layouts.

Medcore is a hospital management system in incremental development. This first phase provides identity, access control and empty workspaces. The longer-term goal is to reduce duplicate patient records, improve coordination across departments and maintain a traceable history of patient-related activities. No clinical or operational workflows or sample datasets ship in this phase.

## Local development on Windows

Use Python 3.12, PostgreSQL (tested with 18), Node.js (tested with 26) and npm. Run the commands below in PowerShell from the repository root. Use the full Python executable path if the Windows Store alias intercepts python.

### 1. Prepare a new database

Connect to your development PostgreSQL instance as a database administrator using psql. Run these once. The password prompt keeps the password out of shell history.

```sql
CREATE ROLE medcore LOGIN;
\password medcore
CREATE DATABASE medcore OWNER medcore;
```

### 2. Configure Django

```powershell
Set-Location backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(64))"
```

Paste the generated value into SECRET_KEY in backend/.env and set POSTGRES_PASSWORD to the password above. Check the host, port and database name before migrating. Keep .env private. Copy examples only on first setup.

```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py createsuperuser
.\.venv\Scripts\python.exe manage.py runserver 127.0.0.1:8000
```

The two accounts migrations are included. The first creates accounts.User, configured in config/settings.py before the initial migration. The second creates five empty permission groups. Use makemigrations only after model changes. Start with a fresh database because switching user models in an existing migrated database requires a separate data migration plan.

### 3. Run React in another terminal

```powershell
Set-Location frontend
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run dev
```

Open [Medcore](http://localhost:5173). Keep this hostname and port for the supplied CSRF settings. Vite proxies /api and /static to API_TARGET. Only public configuration belongs in the frontend.

### 4. Manage access

Sign in at [/login](http://localhost:5173/login) with the bootstrap administrator. Patients can use [/patient](http://localhost:5173/patient) and [/register](http://localhost:5173/register). Sign-in uses username and password.

Use [Django admin](http://127.0.0.1:8000/admin/) as the bootstrap superuser. Under Users, add a username, email and password, explicitly select Employee or Administrator, then save. Edit the account to assign groups. Leave staff and superuser flags off for ordinary portal users. Django staff status controls Django admin access independently of the portal category. User management in Django admin is restricted to administrator superusers.

To delegate provisioning, create a group with the accounts add_user permission and assign it only to trusted administrators. This grants the ability to create both administrator and employee portal accounts through the API. Newly provisioned accounts receive no delegated permissions. The React management pages are placeholders.

## Architecture

- backend/apps/accounts owns the shared user, Django groups, session endpoints, serializers and permission classes. Category selects one portal. Groups can overlap. Front desk, Nurse, Doctor, Records officer and Inventory officer start without permissions. Add explicit permission checks alongside category and object-level scope checks as workflows arrive.
- backend/apps/administration, employees and patients each protect their workspace endpoint on the server. These endpoints currently return only the caller's account. config/urls.py maps all routes.
- frontend/src/components separates atoms, molecules, organisms and templates. pages composes screens. services/auth.js manages HTTP, contexts/SessionProvider.jsx and hooks/useSession.js share session state, and routes/Protected.jsx handles navigation. utils/paths.js maps accounts to /administration, /employees or /patients.
- Session cookies stay HTTP-only. The client requests a masked CSRF token before each write, including anonymous login and registration. Django rotates tokens during login. Sessions have a one-hour lifetime and browser-session cookies. The UI checks on load, focus and once per minute. An observed expiry opens /expired. A fresh anonymous visit to a protected URL opens sign-in.

## API

All paths below include the trailing slash. Send JSON and retain cookies. For POST requests send the token from GET /api/auth/csrf/ in the X-CSRFToken header.

| Method | Path | Fields or access |
| --- | --- | --- |
| GET | /api/auth/csrf/ | Public token |
| POST | /api/auth/login/ | username, password for administrators and employees |
| POST | /api/auth/patient-login/ | username, password for patients |
| POST | /api/auth/register/ | username, email, password. Category fixed to patient |
| GET | /api/auth/me/ | Authenticated account |
| POST | /api/auth/logout/ | Authenticated, empty object |
| POST | /api/auth/password/ | old_password, new_password1, new_password2 |
| POST | /api/auth/reset/ | email. Same success response for known and unknown addresses |
| POST | /api/administration/accounts/ | Administrator with accounts.add_user. Supply username, email, password and category employee or administrator |
| GET | /api/administration/, /api/employees/, /api/patients/ | Matching category only |

Development recovery links print in the Django console. Open the link to set a password using Django's built-in confirmation form. Keep recovery links private. The password change endpoint is API-only.

## Verification

From backend, use a local test role allowed to create a temporary test database. A PostgreSQL administrator can grant ALTER ROLE medcore CREATEDB for local tests and revoke it with ALTER ROLE medcore NOCREATEDB afterward. Never grant this to a production application role.

```powershell
.\.venv\Scripts\python.exe manage.py check
.\.venv\Scripts\python.exe manage.py makemigrations --check --dry-run
.\.venv\Scripts\python.exe manage.py test
```

From frontend run npm.cmd run lint and npm.cmd run build. For the optional Chrome smoke test, point the running development backend at a **disposable migrated database** first. The test registers a temporary account that remains in that database. The flag below only acknowledges this, it does not select a database.

```powershell
$env:MEDCORE_TEST_DB='disposable'
node smoke.mjs
```

## Before deployment

This is a local development foundation. Use HTTPS, disable DEBUG, restrict allowed hosts and origins, configure real mail delivery, serve static assets and route /api to Django on the same origin. Configure SPA history fallback, review proxy trust and shared throttling, run manage.py check --deploy and complete privacy and security review before real use.

## Recommended next phase

Define and test an employee permission matrix, then implement administrator account lifecycle and group assignment with audit logging. Keep clinical workflows separate until those controls are reviewed.

