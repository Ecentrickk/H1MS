---
kind: error_handling
name: FastAPI HTTPException + Axios Interceptor Error Handling Pattern
category: error_handling
scope:
    - '**'
source_files:
    - backend/main.py
    - frontend/src/services/api.js
    - frontend/src/context/AuthContext.js
    - backend/services/pdf_service.py
    - backend/services/whatsapp_service.py
---

The H1MS codebase uses a straightforward, per-route error handling approach rather than a centralized error framework. Errors are handled through FastAPI's built-in `HTTPException` on the backend and try/catch blocks with Axios interceptors on the frontend.

**Backend (FastAPI):**
- All API endpoints raise `HTTPException(status_code=..., detail="...")` for business logic errors (400 for validation/auth failures, 404 for not found, 409 for conflicts like bed availability).
- Authentication errors are handled in the `get_current_user` dependency using try/except around JWT decoding, catching `jwt.ExpiredSignatureError` and generic `Exception`, both converted to 401 HTTPExceptions.
- No custom exception classes or global exception handlers exist — each route handles its own error conditions inline.
- Database operations use async Motor calls without explicit try/catch; errors propagate as unhandled exceptions that FastAPI converts to 500 responses by default.
- The only middleware is CORS configuration; no error logging middleware or request ID tracking exists.

**Frontend (React + Axios):**
- A single Axios instance in `services/api.js` adds Bearer token headers via request interceptor but has no response interceptor for error handling.
- Each component wraps API calls in try/catch blocks, logging errors with `console.error()` and showing user feedback via `toast.error()` from react-hot-toast.
- Auth context catches failed `/auth/me` verification and triggers logout automatically.
- No centralized error boundary, global error handler, or retry logic exists.
- Network errors, 401 responses, and server errors are all handled uniformly with generic catch blocks.

**Conventions observed:**
- Backend: Use descriptive `detail` strings in HTTPExceptions that clients can display directly.
- Frontend: Log errors to console and show toast notifications for user-facing failures.
- No structured error codes or error response envelopes — responses are either successful data or HTTPException JSON.
- Service layer functions (PDF generation, WhatsApp notifications) don't implement error handling; failures would bubble up as unhandled exceptions.