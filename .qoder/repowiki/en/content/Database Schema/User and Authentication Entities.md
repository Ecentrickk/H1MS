# User and Authentication Entities

<cite>
**Referenced Files in This Document**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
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
This document provides a comprehensive guide to user-related database entities and authentication mechanisms in H1MS2. It focuses on:
- User profiles and role definitions (admin, doctor, pharmacist, accountant, receptionist)
- Authentication tables and session management
- Permission structures and role-based access control at the database level
- Field definitions, data types, constraints, and validation rules for user management
- Security considerations for healthcare user data
- Sample queries for authentication and authorization checks

The goal is to make the system understandable for both technical and non-technical readers while providing actionable guidance for implementation and troubleshooting.

## Project Structure
H1MS2 consists of a Python backend and a JavaScript frontend. The backend handles database interactions and API endpoints, while the frontend manages user sessions and role-based UI rendering.

```mermaid
graph TB
subgraph "Frontend"
A["LoginPage.js"]
B["AuthContext.js"]
C["AdminDashboard.js"]
D["DoctorDashboard.js"]
E["PharmacistDashboard.js"]
F["AccountantDashboard.js"]
G["ReceptionistDashboard.js"]
end
subgraph "Backend"
H["main.py"]
I["database.py"]
end
A --> B
B --> H
C --> H
D --> H
E --> H
F --> H
G --> H
H --> I
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)

## Core Components
- User Profile Entity: Represents individual users with personal and professional details.
- Role Definitions: Enumerates roles such as admin, doctor, pharmacist, accountant, and receptionist.
- Authentication Tables: Stores credentials and supports secure login flows.
- Session Management: Tracks active sessions for authenticated users.
- Permissions: Defines access levels per role and resource.

Key responsibilities:
- Enforce data integrity through constraints and validation rules.
- Implement RBAC via role-to-permission mappings.
- Secure sensitive fields using hashing and encryption.
- Provide efficient query patterns for authentication and authorization.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

## Architecture Overview
The authentication flow integrates frontend components with backend services and the database. Roles determine dashboard access and permissions.

```mermaid
sequenceDiagram
participant User as "User"
participant Login as "LoginPage.js"
participant AuthCtx as "AuthContext.js"
participant API as "main.py"
participant DB as "database.py"
User->>Login : Enter credentials
Login->>AuthCtx : Submit login request
AuthCtx->>API : POST /auth/login
API->>DB : Validate credentials and fetch role
DB-->>API : User profile + role
API-->>AuthCtx : JWT/session token
AuthCtx-->>Login : Set session state
Login-->>User : Redirect based on role
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### User Profiles
- Purpose: Store core identity and role assignment for each user.
- Fields:
  - id: Primary key, unique identifier.
  - username: Unique string used for login.
  - email: Unique contact information.
  - password_hash: Securely stored credential hash.
  - role: Enumerated role type (admin, doctor, pharmacist, accountant, receptionist).
  - status: Active/inactive flag.
  - created_at, updated_at: Timestamps for lifecycle tracking.
- Constraints:
  - Unique constraints on username and email.
  - Non-null fields for essential identity attributes.
  - Valid role values enforced by enum or lookup table.
- Validation Rules:
  - Username must be alphanumeric and within length limits.
  - Email must conform to standard format.
  - Password must meet complexity requirements before hashing.

Sample Query Paths:
- Retrieve user by username: Select from users where username equals input.
- Fetch role for authorization: Join users with roles or read role field directly.

Security Considerations:
- Never store plaintext passwords; use strong hashing algorithms.
- Mask sensitive fields in logs and responses.
- Enforce least privilege by restricting direct table access.

**Section sources**
- [database.py](file://backend/database.py)

### Role Definitions
- Purpose: Define discrete roles and associated permissions.
- Roles:
  - Admin: Full system access.
  - Doctor: Clinical data access and patient management.
  - Pharmacist: Medication inventory and dispensing.
  - Accountant: Billing and financial reports.
  - Receptionist: Scheduling and front-desk operations.
- Implementation Options:
  - Single-role model: Direct role field in user profiles.
  - Multi-role model: Separate role assignments with many-to-many mapping.
- Permission Mapping:
  - Map roles to resources and actions (read, write, delete).
  - Use permission tables for fine-grained control if needed.

RBAC at Database Level:
- Enforce role validity via foreign keys or check constraints.
- Centralize permission logic in views or stored procedures.

**Section sources**
- [database.py](file://backend/database.py)

### Authentication Tables
- Purpose: Support secure login and credential verification.
- Fields:
  - user_id: Foreign key linking to user profiles.
  - password_hash: Hashed secret for authentication.
  - last_login: Timestamp of most recent successful login.
  - failed_attempts: Counter for brute-force protection.
  - locked_until: Temporary lockout period after failures.
- Constraints:
  - Referential integrity to user profiles.
  - Non-negative failed attempts with reset on success.
- Validation Rules:
  - Reject invalid credentials promptly.
  - Lock accounts after repeated failures.

Security Considerations:
- Use salted hashing for passwords.
- Rate-limit login attempts at API layer.
- Audit login events for security monitoring.

**Section sources**
- [database.py](file://backend/database.py)

### Session Management
- Purpose: Track active sessions for authenticated users.
- Fields:
  - session_id: Unique session identifier.
  - user_id: Associated user.
  - token: Encrypted session token.
  - expires_at: Expiration timestamp.
  - ip_address, user_agent: Metadata for auditing.
- Constraints:
  - Unique session_id.
  - Foreign key to user profiles.
  - Automatic cleanup of expired sessions.
- Operations:
  - Create session on successful login.
  - Validate token on subsequent requests.
  - Invalidate session on logout or timeout.

Security Considerations:
- Rotate tokens periodically.
- Bind sessions to IP/user-agent when feasible.
- Encrypt tokens at rest and in transit.

**Section sources**
- [database.py](file://backend/database.py)

### Permission Structures
- Purpose: Control access to resources based on roles.
- Models:
  - Role-permission mapping table.
  - Resource-action pairs defining allowed operations.
- Enforcement:
  - Middleware checks role permissions before processing requests.
  - Database views restrict data exposure by role.
- Best Practices:
  - Centralize permission checks in one module.
  - Log denied access for audit trails.

**Section sources**
- [database.py](file://backend/database.py)

### Frontend Integration
- LoginPage.js: Handles user input and submits credentials.
- AuthContext.js: Manages session state and role-based routing.
- Dashboards: Render content based on authenticated role.

Flow Highlights:
- On login success, set session token and redirect to role-specific dashboard.
- Protect routes by checking role in context before rendering.

**Section sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)

## Dependency Analysis
The backend orchestrates authentication and authorization by interacting with the database and exposing APIs consumed by the frontend.

```mermaid
graph TB
FE_Login["LoginPage.js"] --> FE_Auth["AuthContext.js"]
FE_Auth --> BE_API["main.py"]
BE_API --> BE_DB["database.py"]
BE_DB --> Users["Users Table"]
BE_DB --> Auth["Authentication Table"]
BE_DB --> Sessions["Sessions Table"]
BE_DB --> Permissions["Permissions Mapping"]
```

**Diagram sources**
- [LoginPage.js](file://frontend/src/pages/LoginPage.js)
- [AuthContext.js](file://frontend/src/context/AuthContext.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Indexing:
  - Add indexes on frequently queried columns like username, email, and user_id.
- Query Optimization:
  - Use joins sparingly; prefer denormalized views for read-heavy operations.
- Session Cleanup:
  - Schedule periodic tasks to purge expired sessions.
- Caching:
  - Cache role-permission mappings to reduce database load.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common Issues:
- Invalid Credentials:
  - Verify password hashing algorithm consistency.
  - Check failed_attempts and locked_until fields.
- Session Expired:
  - Ensure token expiration handling is correct.
  - Validate session creation and renewal logic.
- Authorization Denials:
  - Confirm role-permission mappings are accurate.
  - Review middleware enforcement points.

Debugging Steps:
- Inspect API logs for error messages.
- Validate database constraints and foreign keys.
- Test authentication endpoints with known credentials.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)

## Conclusion
H1MS2’s user and authentication architecture emphasizes security, clarity, and scalability. By enforcing robust constraints, implementing RBAC at the database level, and managing sessions securely, the system ensures safe and efficient user management. Following the guidelines and sample queries will help maintain integrity and performance across healthcare workflows.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Sample Queries
- Authentication:
  - Validate user credentials and retrieve role.
- Authorization:
  - Check role permissions for a given resource.
- Session Management:
  - Create, validate, and expire sessions.

Note: Replace placeholders with actual column names and table structures as implemented in your schema.

[No sources needed since this section provides conceptual guidance]