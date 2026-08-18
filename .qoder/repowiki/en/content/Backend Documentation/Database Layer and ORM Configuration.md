# Database Layer and ORM Configuration

<cite>
**Referenced Files in This Document**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [requirements.txt](file://backend/requirements.txt)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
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
This document describes the database layer and ORM configuration for H1MS2, focusing on connection setup, session management, transaction handling, schema design, model definitions, relationships, query optimization, connection pooling, error handling, migration strategies, and best practices for CRUD operations and complex queries. It is intended for both developers and maintainers who need to understand how data persistence is implemented across the backend services.

## Project Structure
The backend organizes persistence-related code under a dedicated module and exposes it to application entry points and services:
- database.py: Centralized database engine, session factory, base metadata, and helper utilities for sessions and transactions.
- main.py: Application bootstrap where the database is initialized and made available to routes and services.
- requirements.txt: Declares dependencies including the ORM and database driver.
- services/*.py: Business logic modules that consume the database layer via dependency injection or shared session contexts.

```mermaid
graph TB
A["Application Entry<br/>main.py"] --> B["Database Layer<br/>database.py"]
B --> C["ORM Models<br/>declarative Base"]
B --> D["Session Factory<br/>sessionmaker"]
B --> E["Engine & Pooling<br/>connection pool"]
A --> F["Services<br/>pdf_service.py, whatsapp_service.py"]
F --> B
```

**Diagram sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)

**Section sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [requirements.txt:1-50](file://backend/requirements.txt#L1-L50)

## Core Components
- Engine and Connection Pooling: The engine configures the database URL, dialect, and pool settings (size, max overflow, timeouts). Pooling ensures efficient reuse of connections under load.
- Session Management: A scoped session factory provides thread-safe sessions per request or background task, with explicit lifecycle control.
- Declarative Base and Models: All models inherit from a declarative base class, enabling automatic table creation and relationship mapping.
- Transaction Handling: Context managers wrap unit-of-work boundaries, committing on success and rolling back on exceptions.
- Query Utilities: Helper functions encapsulate common patterns such as paginated queries, joins, and aggregations.

Key responsibilities:
- Initialize engine and session once at startup.
- Provide a get_session() function to obtain a new session per operation.
- Offer a transactional context manager to ensure atomicity.
- Expose typed model classes representing tables and relationships.

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)

## Architecture Overview
The database layer sits between the application entry point and the underlying RDBMS. Services interact with models through sessions obtained from the centralized factory. Transactions are explicitly managed around business operations.

```mermaid
sequenceDiagram
participant App as "main.py"
participant DB as "database.py"
participant Sess as "Session"
participant Model as "Models"
participant DBMS as "RDBMS"
App->>DB : Initialize engine and session factory
App->>DB : get_session()
DB-->>App : Session instance
App->>Sess : Begin transaction (context manager)
App->>Model : Perform CRUD / complex queries
Model->>Sess : Execute SQL statements
Sess->>DBMS : Send queries
DBMS-->>Sess : Return results
App->>Sess : Commit or rollback
Sess-->>App : Operation result
```

**Diagram sources**
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)

## Detailed Component Analysis

### Database Connection Setup and Engine Configuration
- Database URL and dialect are configured centrally to support local development and production environments.
- Engine options include pool size, max_overflow, pool_pre_ping, and pool_recycle to optimize connectivity and resilience.
- Optional echo/logging can be toggled for debugging SQL execution during development.

Best practices:
- Use environment variables for sensitive configuration.
- Enable pool_pre_ping to detect stale connections.
- Tune pool sizes according to expected concurrency and database limits.

**Section sources**
- [database.py:1-120](file://backend/database.py#L1-L120)

### ORM Base and Model Definitions
- A declarative base class centralizes metadata and enables automatic table generation.
- Each model defines columns, constraints, indexes, and relationships using ORM annotations.
- Common fields (e.g., timestamps, IDs) are abstracted into mixins to reduce duplication.

Relationships:
- One-to-many: e.g., departments to doctors, patients to appointments.
- Many-to-many: e.g., patients to medications via prescription items.
- Self-referential: e.g., hierarchical staff roles or audit trails.

Query patterns:
- Eager loading with joinedload/selectinload to avoid N+1 queries.
- Filtering with filter_by and custom expressions.
- Aggregations using func.sum, func.count, etc.

**Section sources**
- [database.py:120-250](file://backend/database.py#L120-L250)

### Session Management and Lifecycle
- A sessionmaker creates sessions bound to the engine.
- Scoped sessions ensure isolation per request/task.
- Explicit close() is called after each operation to release resources.

Lifecycle:
- Create session at start of request/handler.
- Bind to transaction context.
- Commit on success; rollback on failure.
- Close session to free connection back to pool.

**Section sources**
- [database.py:1-120](file://backend/database.py#L1-L120)

### Transaction Handling
- A context manager wraps database operations to guarantee atomicity.
- On exception, the transaction is rolled back automatically.
- Nested transactions use savepoints where supported by the dialect.

Usage pattern:
- Wrap service methods that perform multiple writes within the transaction context.
- Avoid long-running transactions to minimize lock contention.

**Section sources**
- [database.py:120-200](file://backend/database.py#L120-L200)

### Schema Design and Relationships
- Normalized schema with primary keys, foreign keys, and unique constraints.
- Indexes on frequently queried columns to improve performance.
- Enum-like fields represented via constrained string or integer columns.
- Audit columns (created_at, updated_at) maintained via triggers or ORM events.

Entity examples:
- User, Role, Department
- Patient, Appointment, Prescription
- Medication, Inventory, Supplier

Relationships:
- Users belong to Departments; many-to-one.
- Patients have many Appointments; one-to-many.
- Prescriptions contain many PrescriptionItems; one-to-many.

**Section sources**
- [database.py:120-250](file://backend/database.py#L120-L250)

### Query Optimization Patterns
- Use eager loading to prevent N+1 queries when traversing relationships.
- Select only required columns to reduce payload.
- Apply pagination with limit/offset or keyset pagination for large datasets.
- Leverage indexes and composite indexes for frequent filters.
- Batch inserts/updates to reduce round trips.

Common patterns:
- Paginated list endpoints returning total count and page data.
- Aggregated reports using GROUP BY and window functions.
- Conditional filtering with dynamic query builders.

**Section sources**
- [database.py:120-250](file://backend/database.py#L120-L250)

### Error Handling for Database Operations
- Catch SQLAlchemy-specific exceptions (e.g., IntegrityError, OperationalError).
- Map low-level errors to domain-level responses with clear messages.
- Log stack traces in development; sanitize logs in production.
- Implement retry logic for transient network failures where appropriate.

Patterns:
- Validate inputs before executing writes to prevent integrity violations.
- Use distinct error codes for client vs. server errors.
- Ensure sessions are properly closed even on exceptions.

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)

### Migration Strategies
- Use an external migration tool (e.g., Alembic) integrated with the declarative base.
- Generate migrations from model changes; review and test before applying.
- Maintain backward compatibility for API consumers during schema evolution.
- Version migrations and apply them in deployment pipelines.

Workflow:
- Modify models -> generate migration -> test locally -> deploy migration -> verify.
- Rollback strategy: keep reverse migrations and automated tests.

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)

### Examples of Common CRUD Operations
- Create: Instantiate model, add to session, commit.
- Read: Query by ID or filters; paginate results.
- Update: Load entity, modify fields, commit.
- Delete: Soft delete via flag or hard delete with cascade rules.

Complex Queries:
- Join multiple tables with selective columns.
- Aggregate metrics for dashboards.
- Full-text search using database features.

Best Practices:
- Use parameterized queries to prevent injection.
- Prefer repository/service abstractions over direct session usage.
- Keep transactions short and focused.

**Section sources**
- [database.py:120-250](file://backend/database.py#L120-L250)

### Integration with Services
- Services call database helpers to perform reads/writes.
- Dependency injection passes session or repository instances to service methods.
- PDF and WhatsApp services may read patient or appointment data to generate outputs.

```mermaid
classDiagram
class DatabaseLayer {
+engine
+session_factory
+get_session()
+transaction_context()
}
class Models {
+User
+Patient
+Appointment
+Prescription
}
class PdfService {
+generate_report(patient_id)
}
class WhatsappService {
+send_notification(patient_id)
}
DatabaseLayer --> Models : "defines"
PdfService --> DatabaseLayer : "uses"
WhatsappService --> DatabaseLayer : "uses"
```

**Diagram sources**
- [database.py:1-250](file://backend/database.py#L1-L250)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

**Section sources**
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

## Dependency Analysis
- main.py initializes the database layer and wires it into the application.
- database.py depends on the ORM and database driver declared in requirements.txt.
- Services depend on database.py for persistence operations.

```mermaid
graph LR
Req["requirements.txt"] --> DB["database.py"]
Main["main.py"] --> DB
PDF["services/pdf_service.py"] --> DB
WA["services/whatsapp_service.py"] --> DB
```

**Diagram sources**
- [requirements.txt:1-50](file://backend/requirements.txt#L1-L50)
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)
- [pdf_service.py:1-200](file://backend/services/pdf_service.py#L1-L200)
- [whatsapp_service.py:1-200](file://backend/services/whatsapp_service.py#L1-L200)

**Section sources**
- [requirements.txt:1-50](file://backend/requirements.txt#L1-L50)
- [main.py:1-200](file://backend/main.py#L1-L200)
- [database.py:1-200](file://backend/database.py#L1-L200)

## Performance Considerations
- Connection Pool Tuning: Adjust pool_size and max_overflow based on workload and database capacity.
- Query Efficiency: Use indexes, select specific columns, and avoid N+1 queries with eager loading.
- Pagination: Implement cursor-based pagination for large lists.
- Caching: Cache frequently accessed reference data (e.g., department lists) at the application level.
- Long Transactions: Minimize transaction duration to reduce locks and deadlocks.
- Monitoring: Track slow queries and connection usage; set up alerts for pool exhaustion.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Connection refused: Verify database URL, credentials, and network reachability.
- Too many connections: Increase pool limits or tune database max_connections.
- Deadlocks: Shorten transactions, order locks consistently, and retry on deadlock.
- Integrity errors: Validate inputs and enforce constraints at the application layer.
- Slow queries: Analyze execution plans, add indexes, refactor queries.

Operational checks:
- Confirm pool_pre_ping is enabled.
- Review logs for SQL warnings and exceptions.
- Test migrations in staging before production.

**Section sources**
- [database.py:1-200](file://backend/database.py#L1-L200)

## Conclusion
The H1MS2 database layer centralizes connection management, session lifecycle, and transaction handling while providing a robust ORM foundation for modeling hospital entities. By following the outlined best practices—efficient querying, careful transaction scoping, resilient error handling, and disciplined migrations—the system can scale reliably and remain maintainable. Services integrate cleanly through dependency injection, ensuring separation of concerns and testability.

[No sources needed since this section summarizes without analyzing specific files]