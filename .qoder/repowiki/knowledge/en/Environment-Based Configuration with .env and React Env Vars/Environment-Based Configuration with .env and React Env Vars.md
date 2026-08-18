---
kind: configuration_system
name: Environment-Based Configuration with .env and React Env Vars
category: configuration_system
scope:
    - '**'
source_files:
    - backend/.env
    - backend/database.py
    - backend/main.py
    - frontend/src/services/api.js
---

The H1MS application uses a straightforward environment-variable-driven configuration approach, split between the FastAPI backend and the React frontend.

**Backend configuration (Python/FastAPI)**
- All runtime secrets and connection settings are loaded from `backend/.env` using `python-dotenv`. The file is explicitly loaded at module import time in `database.py` via `load_dotenv(ROOT_DIR / '.env')`, ensuring it is available before any other code reads environment variables.
- Key configuration keys used:
  - `MONGO_URL` — MongoDB connection string (default `mongodb://localhost:27017`)
  - `DB_NAME` — database name (default `h1ms_hospital`)
  - `CORS_ORIGINS` — comma-separated CORS allow list (default `*`), parsed by splitting on commas when configuring `CORSMiddleware`
  - `JWT_SECRET` — signing secret for JWT tokens (fallback `secret-key-h1ms` if not set)
  - `ADMIN_EMAIL` / `ADMIN_PASSWORD` — seed admin credentials used during initial DB seeding
- There is no centralized config object or Pydantic settings model; each module calls `os.environ.get(...)` directly where needed (`main.py` for `JWT_SECRET` and `CORS_ORIGINS`, `database.py` for `MONGO_URL` and `DB_NAME`).
- No `.env.example` or schema validation exists; values are read as raw strings with simple defaults.

**Frontend configuration (React/CRA)**
- The only configurable value is the backend API base URL, controlled through the Create React App convention of `REACT_APP_` prefixed environment variables. `frontend/src/services/api.js` reads `process.env.REACT_APP_BACKEND_URL` and falls back to `http://localhost:8000/api`.
- Authentication token handling is also environment-agnostic: the Axios interceptor reads the token from `localStorage` under the key `h1ms_token`; there is no separate env var for token storage location.
- No additional `.env` files exist in the frontend directory beyond what CRA expects.

**Architecture and conventions**
- Configuration is flat and file-based (`.env` for backend, `REACT_APP_*` vars for frontend). There is no layered configuration (e.g., no per-environment overrides like `.env.production`, no YAML/JSON config files).
- Secrets (JWT secret, MongoDB URL) live in the backend `.env`; the frontend has no secrets to manage.
- Default fallback values are provided inline wherever `os.environ.get` is called, so the app runs out-of-the-box without an `.env` file populated.
- Database initialization seeds demo users and data on first run, including hard-coded default passwords that match the `.env` `ADMIN_PASSWORD` value.

**Constraints and observed rules**
- Backend `.env` must be placed at `backend/.env` relative to the Python package root, because `ROOT_DIR = Path(__file__).parent` is used to locate it.
- CORS origins are expected to be a single string containing comma-separated values; the code splits on `,` without trimming whitespace.
- Frontend API URL must include the `/api` suffix if overridden, since the interceptor appends `/api` to whatever `REACT_APP_BACKEND_URL` provides.