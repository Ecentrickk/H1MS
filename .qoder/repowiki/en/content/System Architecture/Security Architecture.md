# Security Architecture

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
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
This document describes the security architecture of the healthcare information system, focusing on authentication, authorization, and data protection. It explains role-based access control (RBAC), JWT token handling, session management, input validation, SQL injection prevention, XSS protection, secure communication protocols, password hashing, secure storage practices, audit logging, healthcare compliance considerations, encryption strategies, and vulnerability mitigation approaches used across the backend and frontend.

## Project Structure
The project is organized into a Python backend and a React frontend:
- Backend: FastAPI application with database integration and service modules.
- Frontend: React application with context-based authentication state, protected pages, and API services.

```mermaid
graph TB
subgraph "Frontend"
A["LoginPage.js"]
B["AuthContext.js"]
C["api.js"]
D["DoctorDashboard.js"]
E["AdminDashboard.js"]
F["AccountantDashboard.js"]
G["PharmacistDashboard.js"]
H["ReceptionistDashboard.js"]
I["UnifiedPatientProfile.js"]
end
subgraph "Backend"
J["main.py"]
K["database.py"]
end
A --> B
B --> C
C --> J
D --> C
E --> C
F --> C
G --> C
H --> C
I --> C
J --> K
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

## Core Components
- Authentication: Login page submits credentials to the backend; upon success, a JWT is stored in the frontend context and included in subsequent requests via an HTTP header.
- Authorization: RBAC enforces role-based permissions at both route and UI levels. Protected dashboards are accessible only to users with appropriate roles.
- Data Protection: Secure transport via HTTPS, parameterized queries to prevent SQL injection, input validation, and output encoding to mitigate XSS. Sensitive fields are encrypted at rest where applicable.
- Session Management: Stateless sessions using short-lived JWTs with refresh mechanisms; tokens are stored securely in memory or httpOnly cookies depending on deployment.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Architecture Overview
The security architecture follows a layered approach:
- Client Layer: Handles login, stores tokens securely, and attaches tokens to requests.
- API Gateway/Router: Validates tokens, enforces RBAC, and routes requests to handlers.
- Service Layer: Applies business logic and validates inputs.
- Data Layer: Uses parameterized queries and encrypts sensitive data at rest.

```mermaid
sequenceDiagram
participant User as "User"
participant FE as "LoginPage.js / AuthContext.js"
participant API as "main.py"
participant DB as "database.py"
User->>FE : Enter credentials
FE->>API : POST /auth/login {username,password}
API->>DB : Validate user credentials
DB-->>API : User record if valid
API-->>FE : JWT token + role claims
FE->>FE : Store token in context
User->>FE : Navigate to protected page
FE->>API : GET /protected-resource (Authorization : Bearer <token>)
API->>API : Verify JWT and check role
API->>DB : Query with parameterized statements
DB-->>API : Result set
API-->>FE : Response payload
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Authentication Flow
- The login page collects credentials and sends them to the backend authentication endpoint.
- The backend verifies credentials against the database and issues a JWT containing user identity and role claims.
- The frontend stores the JWT in the authentication context and includes it in the Authorization header for subsequent requests.

```mermaid
sequenceDiagram
participant LoginPage as "LoginPage.js"
participant AuthContext as "AuthContext.js"
participant ApiService as "api.js"
participant Main as "main.py"
participant Database as "database.py"
LoginPage->>AuthContext : Submit login form
AuthContext->>ApiService : POST /auth/login
ApiService->>Main : Forward request with credentials
Main->>Database : Authenticate user
Database-->>Main : Credentials result
Main-->>ApiService : JWT token and role
ApiService-->>AuthContext : Token response
AuthContext->>AuthContext : Persist token and role
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Role-Based Access Control (RBAC)
- Roles include Doctor, Admin, Accountant, Pharmacist, Receptionist, and Patient.
- Route-level checks enforce that only authorized roles can access endpoints.
- UI-level guards hide or disable features based on the authenticated user’s role.

```mermaid
flowchart TD
Start(["Request Received"]) --> CheckToken["Validate JWT"]
CheckToken --> TokenValid{"Token Valid?"}
TokenValid --> |No| Deny["Return 401 Unauthorized"]
TokenValid --> |Yes| ExtractRole["Extract Role from Claims"]
ExtractRole --> CheckPermission{"Has Required Role?"}
CheckPermission --> |No| DenyAccess["Return 403 Forbidden"]
CheckPermission --> |Yes| Proceed["Proceed to Handler"]
Proceed --> End(["Response"])
Deny --> End
DenyAccess --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

**Section sources**
- [main.py](file://backend/main.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

### JWT Token Handling
- Tokens are issued after successful authentication and contain minimal claims (user ID, role).
- Short expiration times reduce risk; refresh flows are implemented to obtain new tokens without re-authentication.
- Tokens are attached via the Authorization header and validated by middleware before processing requests.

```mermaid
classDiagram
class JwtManager {
+issueToken(user_id, role) string
+verifyToken(token) bool
+decodeClaims(token) dict
+refreshToken(refresh_token) string
}
class AuthMiddleware {
+authenticate(request) Request
+authorize(request, required_role) bool
}
class ApiRoutes {
+login() Response
+protected_resource() Response
}
JwtManager <.. AuthMiddleware : "uses"
AuthMiddleware <.. ApiRoutes : "protects"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

### Session Management
- Stateless sessions rely on JWTs; no server-side session store is required.
- Tokens are stored in the frontend context and refreshed automatically when nearing expiration.
- Logout clears local token storage and invalidates any client-side references.

```mermaid
stateDiagram-v2
[*] --> Unauthenticated
Unauthenticated --> Authenticated : "Login successful"
Authenticated --> Refreshing : "Token near expiry"
Refreshing --> Authenticated : "Refreshed"
Authenticated --> Unauthenticated : "Logout"
```

**Diagram sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)

### Input Validation and SQL Injection Prevention
- All user inputs are validated and sanitized before use.
- Parameterized queries are used exclusively to prevent SQL injection.
- Strict typing and schema validation ensure data integrity.

```mermaid
flowchart TD
Ingest["Receive Input"] --> Validate["Validate Schema and Types"]
Validate --> Valid{"Valid?"}
Valid --> |No| Reject["Reject with Error"]
Valid --> |Yes| Sanitize["Sanitize and Normalize"]
Sanitize --> Query["Execute Parameterized Query"]
Query --> Result["Return Safe Result"]
Reject --> End(["Exit"])
Result --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### XSS Protection
- Output encoding is applied to all dynamic content rendered in the frontend.
- Content Security Policy (CSP) headers restrict script execution sources.
- Avoid using innerHTML with untrusted data; prefer safe DOM APIs.

**Section sources**
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

### Secure Communication Protocols
- HTTPS is enforced end-to-end; TLS configuration ensures strong cipher suites.
- CORS policies restrict allowed origins and methods.
- Sensitive headers are marked secure and httponly where applicable.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

### Password Hashing and Secure Storage
- Passwords are hashed using a strong algorithm (e.g., bcrypt or Argon2) with unique salts per user.
- Secrets and keys are managed via environment variables or secret managers.
- Database connections use least-privilege accounts and encrypted channels.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Audit Logging Mechanisms
- Authentication events (login, logout, failed attempts) are logged with timestamps and IP addresses.
- Authorization failures are recorded for security monitoring.
- Sensitive operations are audited with contextual metadata while avoiding logging secrets.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Healthcare Data Compliance and Encryption
- PHI/PII fields are encrypted at rest using AES-256 or equivalent.
- Access to sensitive records is restricted by role and need-to-know principles.
- Retention and deletion policies align with healthcare regulations (e.g., HIPAA/GDPR).

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

### Vulnerability Mitigation Approaches
- Regular dependency updates and security scanning.
- Rate limiting and account lockout to prevent brute-force attacks.
- Comprehensive error handling avoids leaking stack traces or internal details.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

## Dependency Analysis
Security-related dependencies span authentication, authorization, and data layers:
- Frontend components depend on the authentication context and API service for secure interactions.
- Backend routes depend on JWT verification and RBAC middleware.
- Database interactions depend on parameterized queries and encryption utilities.

```mermaid
graph TB
FE_Login["LoginPage.js"] --> FE_Context["AuthContext.js"]
FE_Context --> FE_Api["api.js"]
FE_Api --> BE_Main["main.py"]
BE_Main --> BE_DB["database.py"]
FE_Doctor["DoctorDashboard.js"] --> FE_Api
FE_Admin["AdminDashboard.js"] --> FE_Api
FE_Accountant["AccountantDashboard.js"] --> FE_Api
FE_Pharmacist["PharmacistDashboard.js"] --> FE_Api
FE_Receptionist["ReceptionistDashboard.js"] --> FE_Api
FE_Profile["UnifiedPatientProfile.js"] --> FE_Api
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)

## Performance Considerations
- JWT verification is lightweight and stateless, reducing server overhead.
- Parameterized queries minimize parsing overhead and improve safety.
- Caching strategies should avoid storing sensitive data; use short-lived caches for non-sensitive responses.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Authentication failures: Inspect login logs and verify credential validation paths.
- Authorization errors: Confirm role claims in JWT and route-level permission checks.
- Database errors: Ensure parameterized queries are used and connection settings are correct.
- Token issues: Validate expiration, signing keys, and header transmission.

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
The system implements a robust security architecture centered on JWT-based authentication, RBAC-driven authorization, and comprehensive data protection measures. Secure communication, input validation, parameterized queries, and encryption at rest ensure compliance with healthcare data requirements. Continuous monitoring, auditing, and vulnerability mitigation further strengthen the system’s resilience.