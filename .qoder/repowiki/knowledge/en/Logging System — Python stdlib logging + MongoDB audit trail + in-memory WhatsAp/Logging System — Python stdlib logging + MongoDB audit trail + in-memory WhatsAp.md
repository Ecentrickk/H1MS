---
kind: logging_system
name: Logging System — Python stdlib logging + MongoDB audit trail + in-memory WhatsApp logs
category: logging_system
scope:
    - '**'
source_files:
    - backend/main.py
    - backend/services/whatsapp_service.py
---

The H1MS application uses a lightweight, ad-hoc logging approach split across three layers rather than a centralized logging framework.

**Backend (Python/FastAPI)**
- Process-level logging relies on Python's built-in `logging` module. A single logger instance is created per module via `logging.getLogger("whatsapp_service")` and used exclusively at the `info` level to record WhatsApp notification events (`[WhatsApp Engine Triggered] ...`). No log level configuration, handlers, or formatters are set up; output goes to stderr by default.
- There is no structured logging library (e.g., structlog, python-json-logger) and no request/response middleware that captures HTTP traffic.

**Audit trail (MongoDB-backed)**
- Operational actions are persisted as structured documents through a shared `log_audit_action(user_name, user_role, action, details, status)` helper defined in `backend/main.py`. Each entry contains `id`, `timestamp` (UTC ISO), `user_name`, `user_role`, `action`, `details`, and `status`. This is the only persistent, queryable log surface and is exposed via the `/api/admin/audit-logs` endpoint.
- Audit entries are written after every state-changing route (login, patient registration, vitals update, IPD admission/discharge, appointment booking/update, consultation creation, prescription signing, lab report result submission, certificate issuance, invoice generation/payment, inventory add, prescription dispense, user creation).

**In-memory WhatsApp notification logs**
- The `services/whatsapp_service.py` module maintains an in-memory list `whatsapp_logs` of notification records with fields `id`, `event_trigger`, `recipient_type`, `recipient_name`, `phone`, `message`, `timestamp`, `status`. These are appended whenever a `WhatsAppNotificationEngine` method is called and exposed through the `/api/notifications/whatsapp-logs` endpoint. Because this list lives in process memory, it is not durable across restarts.

**Frontend (React)**
- Frontend logging is informal: `console.error(...)` calls scattered across page components for error reporting, and `toast.error(...)` from a toast library for user-facing error notifications. There is no centralized logger, log level strategy, or structured client-side logging pipeline.

**Architecture & conventions observed**
- Backend operational logging is event-driven and stored in MongoDB rather than text files; there is no file-based log rotation or external log aggregator.
- Log entries use consistent UTC ISO timestamps and UUID-like IDs generated inline.
- WhatsApp notification logs are intentionally ephemeral and served over REST for the admin dashboard; they are not part of the audit trail.
- No environment variables control log verbosity, sinks, or formatting; the system relies on Python's default stderr handler.