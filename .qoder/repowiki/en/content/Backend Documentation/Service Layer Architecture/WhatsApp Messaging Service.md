# WhatsApp Messaging Service

<cite>
**Referenced Files in This Document**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)
- [requirements.txt](file://backend/requirements.txt)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document provides comprehensive documentation for the WhatsApp messaging service integrated into H1MS2. It explains how the backend integrates with the WhatsApp API, formats messages for notifications and patient communications, tracks delivery status, and manages conversation states. It also covers configuration requirements for credentials, message templates, rate limiting, error handling, retry mechanisms, and security considerations for patient data privacy.

## Project Structure
The WhatsApp feature spans both backend and frontend:
- Backend: Python service implementing WhatsApp API integration, message formatting, delivery tracking, and retries.
- Frontend: React component and API client to trigger WhatsApp actions from the UI.

```mermaid
graph TB
subgraph "Frontend"
WD["WhatsAppDrawer.js"]
API["api.js"]
end
subgraph "Backend"
MAIN["main.py"]
WS["whatsapp_service.py"]
REQ["requirements.txt"]
end
WD --> API
API --> MAIN
MAIN --> WS
WS --> |"HTTP"| WA_API["WhatsApp Business API"]
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [requirements.txt](file://backend/requirements.txt)

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)
- [requirements.txt](file://backend/requirements.txt)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- WhatsAppService (Python): Encapsulates WhatsApp API calls, template rendering, delivery status polling, retries, and error handling.
- Backend API (FastAPI/Flask in main.py): Exposes endpoints to send messages, check status, and manage templates.
- Frontend Drawer (React): Provides a UI to compose and send WhatsApp messages and view statuses.
- API Client (JS): Calls backend endpoints with appropriate payloads.

Key responsibilities:
- Message formatting: text, media, and template-based messages.
- Delivery tracking: polling or webhook-driven status updates.
- Retry logic: exponential backoff for transient failures.
- Configuration: credentials, base URLs, template IDs, and rate limits.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The system follows a layered architecture:
- Presentation layer (React drawer) triggers actions.
- API layer exposes REST endpoints.
- Service layer handles business logic and WhatsApp integration.
- External dependency is the WhatsApp Business API.

```mermaid
sequenceDiagram
participant User as "User"
participant Drawer as "WhatsAppDrawer.js"
participant Client as "api.js"
participant Server as "main.py"
participant Service as "whatsapp_service.py"
participant WA as "WhatsApp Business API"
User->>Drawer : Compose message / select template
Drawer->>Client : Send request {recipient, type, payload}
Client->>Server : POST /send-whatsapp
Server->>Service : send_message(...)
Service->>WA : HTTP POST (message/template)
WA-->>Service : {id, status, timestamp}
Service-->>Server : result + metadata
Server-->>Client : 200 OK {messageId, status}
Note over Service,WA : Optional : poll or webhook for delivery updates
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### WhatsAppService (Python)
Responsibilities:
- Initialize with credentials and configuration.
- Format messages: plain text, media attachments, and template-based messages.
- Send messages via WhatsApp Business API.
- Track delivery status using message IDs.
- Implement retry with exponential backoff for transient errors.
- Enforce rate limiting and queueing if needed.

Data structures and complexity:
- Message payload objects with fields like recipient, content type, template ID, variables, and media URL.
- Status tracking uses a map of messageId to status entries; operations are O(1) average for lookups.
- Retry logic uses bounded attempts and exponential backoff to avoid overwhelming the API.

Error handling:
- Network timeouts, invalid credentials, template validation errors, and rate limit responses are handled gracefully.
- Non-retryable errors return immediate failure; retryable errors trigger backoff.

Security:
- Secrets stored securely (environment variables or secret manager).
- PII redaction before logging.
- TLS enforced for all outbound requests.

```mermaid
classDiagram
class WhatsAppService {
+__init__(config)
+send_text(recipient, text)
+send_media(recipient, media_url, caption)
+send_template(recipient, template_id, variables)
+get_status(message_id)
+retry_on_failure(func, max_retries)
-validate_config()
-format_payload(type, data)
-handle_rate_limit()
}
```

**Diagram sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Backend API (main.py)
Endpoints:
- POST /send-whatsapp: Accepts recipient, message type, and payload; returns messageId and initial status.
- GET /status/{messageId}: Returns latest delivery status and timestamps.
- POST /templates: Manage or validate templates.

Validation and flow:
- Input validation ensures required fields and allowed types.
- Delegates to WhatsAppService for sending and status retrieval.
- Returns standardized JSON responses with error codes.

```mermaid
flowchart TD
Start(["Request Received"]) --> Validate["Validate Payload"]
Validate --> Valid{"Valid?"}
Valid --> |No| ErrResp["Return 400 Bad Request"]
Valid --> |Yes| CallService["Call WhatsAppService.send_*"]
CallService --> SendOK{"Send Success?"}
SendOK --> |No| HandleErr["Handle Error (retry or fail)"]
SendOK --> |Yes| ReturnOK["Return {messageId, status}"]
HandleErr --> ReturnErr["Return 5xx or specific error code"]
ReturnOK --> End(["Done"])
ReturnErr --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [main.py](file://backend/main.py)

### Frontend Drawer (WhatsAppDrawer.js)
Features:
- UI to select message type (text, media, template).
- Template variable input and preview.
- Media upload and URL handling.
- Display real-time status updates.

Integration:
- Uses api.js to call backend endpoints.
- Handles success/error feedback and displays status badges.

```mermaid
sequenceDiagram
participant U as "User"
participant D as "WhatsAppDrawer.js"
participant C as "api.js"
participant S as "main.py"
U->>D : Choose template / enter variables
D->>C : POST /send-whatsapp {type : "template", template_id, variables}
C->>S : Forward request
S-->>C : {messageId, status}
C-->>D : Response
D->>D : Update UI with status badge
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
External dependencies:
- WhatsApp Business API (HTTPS)
- HTTP client library (e.g., requests or httpx)
- JSON serialization/deserialization
- Environment-based configuration loader

Internal dependencies:
- main.py depends on whatsapp_service.py for core functionality.
- Frontend components depend on api.js for network calls.

```mermaid
graph LR
A["WhatsAppDrawer.js"] --> B["api.js"]
B --> C["main.py"]
C --> D["whatsapp_service.py"]
D --> E["WhatsApp Business API"]
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [requirements.txt](file://backend/requirements.txt)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Performance Considerations
- Rate limiting: Implement token bucket or sliding window to respect WhatsApp API quotas.
- Concurrency: Use async I/O for HTTP calls to improve throughput.
- Caching: Cache template definitions and validated configurations.
- Backpressure: Queue messages during high load and process with bounded workers.
- Monitoring: Track latency, error rates, and retry counts.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues:
- Invalid credentials: Verify environment variables and permissions.
- Template errors: Ensure template IDs exist and variables match expected placeholders.
- Rate limit exceeded: Reduce concurrency and implement backoff.
- Delivery failures: Check recipient number format and opt-in status.

Debugging steps:
- Enable structured logs with sensitive data masked.
- Inspect response payloads and status codes.
- Use messageId to query status endpoint.
- Review retry logs and backoff intervals.

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)

## Conclusion
The WhatsApp messaging service in H1MS2 provides robust capabilities for sending notifications, appointment reminders, and patient communications through the WhatsApp Business API. With secure configuration, reliable delivery tracking, and resilient retry mechanisms, it supports scalable and compliant healthcare communication workflows. Proper monitoring and error handling ensure operational stability and user trust.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Configuration Requirements
- Credentials:
  - WhatsApp API key/token
  - Phone number ID and Business Account ID
- Templates:
  - Pre-approved template IDs and variable schemas
- Rate Limiting:
  - Max requests per minute/hour
  - Backoff strategy parameters
- Security:
  - TLS enforcement
  - Secret storage best practices
  - PII masking in logs

[No sources needed since this section provides general guidance]

### Examples of Sending Different Message Types
- Text message:
  - Recipient phone number and message body.
- Media message:
  - Recipient, media URL, and optional caption.
- Template message:
  - Recipient, template ID, and variables array.

[No sources needed since this section provides general guidance]

### Handling Delivery Confirmations
- Polling approach:
  - Query status endpoint periodically using messageId.
- Webhook approach:
  - Receive delivery events from WhatsApp and update local state.

[No sources needed since this section provides general guidance]

### Managing Conversation States
- Track conversation lifecycle:
  - Sent, Delivered, Read, Failed.
- Maintain last interaction timestamp.
- Enforce opt-in compliance before sending.

[No sources needed since this section provides general guidance]

### Error Handling and Retry Mechanisms
- Retry on transient errors with exponential backoff.
- Immediate failure for non-retryable errors (invalid template, unauthorized).
- Circuit breaker pattern to prevent cascading failures.

[No sources needed since this section provides general guidance]

### Security Considerations for Patient Data Privacy
- Encrypt data in transit and at rest.
- Mask PII in logs and error messages.
- Restrict access to WhatsApp endpoints via authentication and authorization.
- Audit message sending activities for compliance.

[No sources needed since this section provides general guidance]