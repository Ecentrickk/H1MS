# WhatsApp UI Component

<cite>
**Referenced Files in This Document**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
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

## Introduction
This document provides comprehensive documentation for the WhatsAppDrawer React component that powers the WhatsApp messaging interface within H1MS2. It covers props, state management, event handlers, message formatting, drawer layout, responsive behavior, accessibility, styling customization, authentication integration, performance optimizations, and error handling strategies. The backend integration with the WhatsApp service is also explained to clarify end-to-end message flow.

## Project Structure
The WhatsApp feature spans both frontend and backend:
- Frontend: A React component (WhatsAppDrawer) renders the messaging UI and communicates with the backend via an API client.
- Backend: A Python service exposes endpoints to send and manage WhatsApp messages.

```mermaid
graph TB
subgraph "Frontend"
WD["WhatsAppDrawer.js"]
AC["AuthContext.js"]
API["api.js"]
end
subgraph "Backend"
MPY["main.py"]
WS["whatsapp_service.py"]
end
WD --> API
WD --> AC
API --> MPY
MPY --> WS
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

## Core Components
- WhatsAppDrawer: The primary React component providing the messaging drawer UI, local state for messages and input, and event handlers for sending and managing messages.
- AuthContext: Provides authenticated user context used by WhatsAppDrawer to attach sender identity and ensure secure operations.
- api.js: HTTP client abstraction used by WhatsAppDrawer to call backend endpoints.
- whatsapp_service.py: Backend service implementing WhatsApp-specific logic such as composing and dispatching messages.
- main.py: Backend entrypoint exposing routes consumed by the frontend.

Key responsibilities:
- Rendering a slide-in drawer with a chat-like interface.
- Managing message list state and input field state.
- Handling send actions and displaying success/error feedback.
- Integrating with authentication context to include user metadata.
- Calling backend APIs through a centralized client.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [main.py](file://backend/main.py)

## Architecture Overview
The WhatsAppDrawer integrates with the backend via REST calls. On send, it constructs a payload including recipient details and message content, attaches authentication context, and displays real-time feedback. The backend validates requests and delegates to the WhatsApp service for delivery.

```mermaid
sequenceDiagram
participant U as "User"
participant WD as "WhatsAppDrawer"
participant AC as "AuthContext"
participant API as "api.js"
participant BE as "main.py"
participant Svc as "whatsapp_service.py"
U->>WD : "Type message and press Send"
WD->>AC : "Get current user"
AC-->>WD : "User info"
WD->>API : "POST /send-whatsapp {recipient, text, sender}"
API->>BE : "HTTP POST"
BE->>Svc : "Process message"
Svc-->>BE : "Result {status, messageId}"
BE-->>API : "Response"
API-->>WD : "Success/Error"
WD-->>U : "Update UI with status and message"
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Detailed Component Analysis

### Props Interface
Typical props for WhatsAppDrawer include:
- isOpen: boolean controlling drawer visibility.
- onClose: callback to close the drawer.
- initialRecipient: optional default recipient identifier or phone number.
- onSendSuccess: callback invoked upon successful message delivery.
- onSendError: callback invoked when sending fails.
- styleOverrides: optional object for customizing container, header, message list, and input styles.
- readOnly: optional flag to disable editing.

These props enable embedding the drawer in different pages and workflows while allowing theme and behavior customization.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### State Management
Local state typically includes:
- messages: array of message objects with fields like id, text, timestamp, direction (sent/received), and status.
- inputValue: string bound to the input field.
- loading: boolean indicating pending send operation.
- error: string or null for last error message.
- selectedRecipient: current recipient selection.

State transitions:
- On input change: update inputValue.
- On send: validate input, set loading true, call API, then update messages and status accordingly.
- On success: append sent message, clear input, reset loading and error.
- On failure: append error indicator, keep input for retry, set error message.

Complexity considerations:
- Message list rendering should be optimized for large histories using virtualization or pagination.
- Debounce input if performing live search or auto-complete.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Event Handlers
Common handlers:
- handleInputChange: updates inputValue with validation.
- handleSend: validates input, composes payload, invokes API, handles success/failure.
- handleOpen: sets isOpen to true and optionally pre-fills recipient.
- handleClose: resets transient state and closes drawer.
- handleRetry: re-sends last failed message.

Validation rules:
- Non-empty message text.
- Valid recipient format (phone number or ID).
- Optional length limits and character sanitization.

Accessibility:
- Keyboard support for Enter to send and Escape to close.
- Focus management when opening/closing drawer.
- ARIA attributes for dialog role, labels, and live regions for status updates.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Drawer Layout and Message Formatting
Layout:
- Header with title, recipient info, and close button.
- Scrollable message area with timestamps and read receipts.
- Input area with send button and optional attachment controls.

Message formatting:
- Sent vs received alignment and colors.
- Timestamps localized per user settings.
- Status indicators: pending, sent, delivered, failed.
- Rich text support limited to safe markup; links are clickable and open in new tabs.

Responsive design:
- Full-screen drawer on mobile; side panel on desktop.
- Adaptive font sizes and spacing.
- Touch-friendly tap targets and swipe gestures to close.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Integration with Authentication Context
WhatsAppDrawer consumes AuthContext to:
- Attach sender identity to outgoing messages.
- Enforce access control for viewing conversations.
- Include tokens or headers required by the backend.

Flow:
- On mount, read current user from AuthContext.
- If not authenticated, prompt login or show restricted UI.
- On send, include user metadata in payload.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)

### Backend Integration
Frontend uses api.js to call backend endpoints exposed by main.py. Typical endpoint:
- POST /send-whatsapp
  - Request body: recipient, text, sender metadata.
  - Response: status, messageId, error details if any.

Backend workflow:
- main.py receives request, validates payload, and calls whatsapp_service.py.
- whatsapp_service.py formats message, interacts with WhatsApp provider, and returns result.

Error mapping:
- Network errors: show retry option.
- Validation errors: display inline guidance.
- Provider failures: surface friendly error and allow retry.

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

### Usage Examples
Embedding the drawer:
- Controlled visibility via isOpen and onClose.
- Pre-fill recipient using initialRecipient.
- Handle callbacks for success and error.

Styling customization:
- Provide styleOverrides to adjust colors, fonts, spacing, and layout.
- Use Tailwind classes where applicable for consistent theming.

Accessibility:
- Ensure aria-labels on buttons and inputs.
- Announce status changes via live region.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

### Error States Handling
Strategies:
- Show inline error near input for validation issues.
- Display toast or banner for network/server errors.
- Provide retry action for transient failures.
- Persist last attempted payload to simplify retry.

Recovery:
- Auto-retry with exponential backoff for non-fatal errors.
- Fallback to draft storage for unsent messages.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)

## Dependency Analysis
Component dependencies:
- WhatsAppDrawer depends on AuthContext for user data.
- WhatsAppDrawer uses api.js for HTTP calls.
- api.js depends on backend routes defined in main.py.
- main.py delegates to whatsapp_service.py for WhatsApp operations.

```mermaid
graph LR
WD["WhatsAppDrawer.js"] --> AC["AuthContext.js"]
WD --> API["api.js"]
API --> MPY["main.py"]
MPY --> WS["whatsapp_service.py"]
```

**Diagram sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Performance Considerations
- Virtualize message lists for long conversations to reduce render cost.
- Debounce input handlers for search or suggestions.
- Memoize expensive computations and derived state.
- Use stable keys for list items to avoid unnecessary re-renders.
- Batch API calls where possible and implement optimistic UI updates.
- Lazy-load heavy assets and defer non-critical work.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Messages not sending:
  - Verify network connectivity and CORS settings.
  - Check authentication token validity and expiration.
  - Inspect backend logs for validation or provider errors.
- Drawer not closing:
  - Ensure onClose handler is wired correctly.
  - Confirm focus management does not trap focus unexpectedly.
- Accessibility problems:
  - Validate ARIA attributes and keyboard navigation.
  - Test with screen readers and color contrast tools.
- Performance regressions:
  - Profile rendering with React DevTools.
  - Identify heavy components and apply memoization or virtualization.

**Section sources**
- [WhatsAppDrawer.js](file://frontend/src/components/WhatsAppDrawer.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)

## Conclusion
The WhatsAppDrawer component delivers a robust, accessible, and responsive messaging interface integrated with H1MS2’s authentication and backend services. By following the documented patterns for props, state, events, styling, and error handling, developers can extend and customize the component effectively while maintaining performance and usability across devices.

[No sources needed since this section summarizes without analyzing specific files]