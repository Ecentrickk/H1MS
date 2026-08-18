# Notification Workflows

<cite>
**Referenced Files in This Document**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)
- [test_api.py](file://backend/test_api.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)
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
This document explains the notification workflows in H1MS2 that use WhatsApp messaging to deliver automated alerts such as appointment reminders, prescription alerts, lab results notifications, and billing updates. It covers trigger points, message templates, personalization, scheduling, user preferences (opt-in/opt-out), delivery status tracking, and best practices for timing, formatting, and compliance with healthcare communication regulations. The content is grounded in the repository’s backend services and frontend components related to WhatsApp integration.

## Project Structure
The H1MS2 project includes a Python-based backend providing WhatsApp messaging capabilities and a React-based frontend offering a WhatsApp drawer interface and API utilities. Key areas:
- Backend services implement WhatsApp messaging and PDF generation utilities.
- Backend entrypoint exposes endpoints used by the frontend or internal schedulers.
- Frontend provides UI elements and API helpers for initiating and managing WhatsApp notifications.

```mermaid
graph TB
subgraph "Frontend"
WA_Drawer["WhatsAppDrawer.js"]
API_Util["api.js"]
App["App.js"]
IndexJS["index.js"]
end
subgraph "Backend"
Main["main.py"]
DB["database.py"]
WA_Svc["whatsapp_service.py"]
PDF_Svc["pdf_service.py"]
Req["requirements.txt"]
TestAPI["test_api.py"]
end
WA_Drawer --> API_Util
API_Util --> Main
Main --> WA_Svc
Main --> DB
Main --> PDF_Svc
WA_Svc --> DB
PDF_Svc --> DB
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

**Section sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [App.js](file://frontend/src/App.js)
- [index.js](file://frontend/src/index.js)

## Core Components
- WhatsApp Service: Encapsulates sending messages via WhatsApp, handling payloads, retries, and status updates.
- PDF Service: Generates or attaches PDFs (e.g., prescriptions, lab reports, invoices) for WhatsApp delivery.
- Database: Persists patient data, message logs, preferences, and delivery statuses.
- Backend Entrypoint: Exposes endpoints for triggering notifications and querying status.
- Frontend WhatsApp Drawer: Provides a UI for staff to initiate or review WhatsApp communications.
- Frontend API Utilities: Helper functions to call backend endpoints for sending and tracking messages.

Key responsibilities:
- Triggering notifications based on events or schedules.
- Rendering personalized message templates.
- Managing opt-in/opt-out preferences.
- Tracking delivery and read receipts.
- Attaching relevant documents (PDFs).

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The notification architecture follows a clear separation between frontend triggers and backend processing:
- Frontend initiates actions through the WhatsApp Drawer or scheduled tasks.
- Backend endpoints receive requests, validate inputs, and orchestrate message creation.
- WhatsApp Service composes messages using templates and sends them via the WhatsApp provider.
- Database records message metadata, preferences, and delivery outcomes.
- PDF Service generates attachments when needed.

```mermaid
sequenceDiagram
participant Staff as "Staff UI"
participant WA_Drawer as "WhatsAppDrawer.js"
participant API as "api.js"
participant Backend as "main.py"
participant WA_Svc as "whatsapp_service.py"
participant DB as "database.py"
participant PDF as "pdf_service.py"
Staff->>WA_Drawer : "Initiate notification"
WA_Drawer->>API : "Call sendNotification(payload)"
API->>Backend : "POST /notifications/send"
Backend->>DB : "Validate patient & preferences"
Backend->>PDF : "Generate attachment if required"
PDF-->>Backend : "PDF bytes or path"
Backend->>WA_Svc : "Compose & send message"
WA_Svc->>DB : "Log message & status"
WA_Svc-->>Backend : "Delivery result"
Backend-->>API : "Response {status, messageId}"
API-->>WA_Drawer : "Update UI with status"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### WhatsApp Service
Responsibilities:
- Compose messages from templates with personalization variables.
- Handle retries and exponential backoff for transient failures.
- Record delivery states and update database records.
- Attach PDFs when requested.

Operational flow:
- Validate recipient phone number and consent.
- Render template with context (patient name, appointment time, etc.).
- Send via WhatsApp provider and capture response.
- Persist logs and status.

```mermaid
flowchart TD
Start(["Send Message"]) --> Validate["Validate Phone & Consent"]
Validate --> Valid{"Valid?"}
Valid --> |No| Reject["Reject Request"]
Valid --> |Yes| Render["Render Template"]
Render --> Attach{"Attachment Needed?"}
Attach --> |Yes| GenPDF["Generate PDF"]
GenPDF --> Send["Send via WhatsApp Provider"]
Attach --> |No| Send
Send --> Status{"Provider Response"}
Status --> |Success| LogOK["Log Success"]
Status --> |Failure| Retry["Retry with Backoff"]
Retry --> Status
Status --> |Max Retries| LogFail["Log Failure"]
LogOK --> End(["Done"])
LogFail --> End
Reject --> End
```

**Diagram sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

**Section sources**
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

### PDF Service
Responsibilities:
- Generate PDFs for prescriptions, lab results, and billing statements.
- Provide secure storage paths and cleanup policies.
- Integrate with WhatsApp service for attachment delivery.

Workflow highlights:
- Input validation for report types and patient identifiers.
- Template rendering for structured documents.
- Secure file handling and access controls.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### Database Layer
Responsibilities:
- Store patient profiles, contact details, and consent flags.
- Maintain message logs including timestamps, payloads, and delivery statuses.
- Track scheduling configurations and recurring rules.

Data considerations:
- Ensure PHI protection and encryption at rest where applicable.
- Index frequently queried fields (phone numbers, message IDs, statuses).
- Audit trails for compliance.

**Section sources**
- [database.py](file://backend/database.py)

### Backend Entrypoint
Responsibilities:
- Expose endpoints for sending notifications and querying status.
- Validate request payloads and enforce authorization.
- Orchestrate calls to WhatsApp and PDF services.

Endpoint patterns:
- POST /notifications/send: Initiates a notification.
- GET /notifications/status/{id}: Retrieves delivery status.
- PUT /preferences/update: Updates opt-in/opt-out settings.

**Section sources**
- [main.py](file://backend/main.py)

### Frontend WhatsApp Drawer
Responsibilities:
- Provide staff-facing UI to select patients and choose notification types.
- Display real-time status updates and history.
- Allow quick edits to preferences and re-sending.

User interactions:
- Select patient and notification category.
- Preview personalized message.
- Confirm and send; view delivery outcomes.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Frontend API Utilities
Responsibilities:
- Wrap backend endpoints with consistent error handling.
- Manage authentication headers and retries.
- Normalize responses for UI consumption.

**Section sources**
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
The system exhibits clear layering:
- Frontend depends on API utilities and backend endpoints.
- Backend orchestrates WhatsApp and PDF services while persisting state to the database.
- External dependencies are declared in requirements and managed by the runtime environment.

```mermaid
graph LR
WA_Drawer["WhatsAppDrawer.js"] --> API_Util["api.js"]
API_Util --> Main["main.py"]
Main --> WA_Svc["whatsapp_service.py"]
Main --> PDF_Svc["pdf_service.py"]
Main --> DB["database.py"]
WA_Svc --> DB
PDF_Svc --> DB
Main --> Req["requirements.txt"]
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [requirements.txt](file://backend/requirements.txt)

**Section sources**
- [requirements.txt](file://backend/requirements.txt)

## Performance Considerations
- Batch operations: Group non-urgent notifications to reduce provider load.
- Caching: Cache templates and static content to minimize rendering overhead.
- Concurrency: Use asynchronous workers for sending messages to avoid blocking requests.
- Rate limiting: Respect provider limits and implement backoff strategies.
- Storage: Optimize PDF generation and temporary file cleanup.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Invalid phone number or missing consent: Validate input and check preference records before sending.
- Provider errors: Implement retry logic and monitor logs for transient failures.
- Missing attachments: Verify PDF generation steps and file permissions.
- Delivery delays: Check queue lengths and worker capacity.

Diagnostic steps:
- Inspect message logs for payload and status codes.
- Review preference tables for opt-out flags.
- Validate endpoint responses and error messages.

**Section sources**
- [test_api.py](file://backend/test_api.py)
- [database.py](file://backend/database.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Conclusion
H1MS2’s WhatsApp notification system integrates frontend triggers with robust backend services to deliver timely, personalized healthcare communications. By leveraging templates, scheduling, preference management, and delivery tracking, the system supports critical workflows like appointment reminders, prescription alerts, lab results, and billing updates. Adhering to best practices ensures reliability, performance, and compliance with healthcare communication standards.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Trigger Points for Automated Notifications
- Appointment Reminders: Scheduled jobs trigger reminders prior to visit times.
- Prescription Alerts: Pharmacy workflow events trigger refill or pickup notifications.
- Lab Results: Lab information systems emit events upon result availability.
- Billing Updates: Invoicing system emits events for payment due or receipt issuance.

[No sources needed since this section provides conceptual guidance]

### Message Template System and Personalization
- Templates support placeholders for patient names, dates, times, and document links.
- Context objects supply dynamic values for each notification type.
- Validation ensures safe rendering and prevents injection risks.

[No sources needed since this section provides conceptual guidance]

### Scheduling Mechanisms
- Cron-like jobs or task queues schedule recurring and one-off notifications.
- Configurable windows respect local time zones and clinic hours.
- Priority queues ensure urgent messages are sent promptly.

[No sources needed since this section provides conceptual guidance]

### User Preference Management and Opt-In/Opt-Out
- Preferences stored per patient include consent flags and channel selection.
- UI allows updating preferences and viewing history.
- Backend enforces opt-out checks before sending.

[No sources needed since this section provides conceptual guidance]

### Delivery Status Tracking
- Logs capture send attempts, provider responses, and final statuses.
- UI displays real-time progress and historical records.
- Alerts notify staff of persistent failures.

[No sources needed since this section provides conceptual guidance]

### Best Practices for Timing, Formatting, and Compliance
- Timing: Avoid late-night or weekend sends unless explicitly consented.
- Formatting: Keep messages concise, include opt-out instructions, and avoid sensitive details in plain text.
- Compliance: Follow HIPAA/GDPR guidelines, encrypt PHI, maintain audit trails, and honor consent revocations.

[No sources needed since this section provides general guidance]