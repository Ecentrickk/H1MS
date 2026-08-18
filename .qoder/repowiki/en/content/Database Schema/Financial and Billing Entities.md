# Financial and Billing Entities

<cite>
**Referenced Files in This Document**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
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
This document provides a comprehensive guide to the financial and billing entities within H1MS2, focusing on transaction tables, billing records, payment processing, insurance claims, and financial reporting structures. It explains field definitions for invoices, payments, refunds, and financial summaries; outlines audit trails for financial transactions; details data integrity constraints; and includes examples of billing calculations, payment reconciliation queries, and financial report generation patterns. The content is derived from the backend database layer and frontend dashboards that expose financial workflows.

## Project Structure
H1MS2 follows a clear separation between backend services and frontend dashboards:
- Backend: Python-based API and database layer responsible for persistence and business logic.
- Frontend: React-based dashboards for different roles (Accountant, Admin, Doctor, Pharmacist, Receptionist), with shared services for API calls.

```mermaid
graph TB
subgraph "Frontend"
ACD["AccountantDashboard.js"]
AD["AdminDashboard.js"]
DD["DoctorDashboard.js"]
PD["PharmacistDashboard.js"]
RD["ReceptionistDashboard.js"]
UPP["UnifiedPatientProfile.js"]
APIJS["api.js"]
end
subgraph "Backend"
MAIN["main.py"]
DBPY["database.py"]
end
ACD --> APIJS
AD --> APIJS
DD --> APIJS
PD --> APIJS
RD --> APIJS
UPP --> APIJS
APIJS --> MAIN
MAIN --> DBPY
```

**Diagram sources**
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)

## Core Components
The financial and billing system centers around these core components:
- Database Layer: Manages schema, transactions, and persistence for all financial entities.
- API Layer: Exposes endpoints for creating, updating, querying, and reconciling financial records.
- Role-Based Dashboards: Provide UIs for accountants, admins, doctors, pharmacists, and receptionists to perform billing, payments, and reporting tasks.

Key responsibilities:
- Invoices: Generate and manage billing records per patient or visit.
- Payments: Record incoming payments, partial/full settlements, and payment methods.
- Refunds: Handle refund issuance and linkage to original payments/invoices.
- Insurance Claims: Track claim submissions, approvals, and reimbursements.
- Audit Trails: Log all financial operations with timestamps and actor information.
- Reporting: Aggregate totals, balances, and trends for financial insights.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The financial architecture integrates frontend dashboards with backend services and the database layer. Requests flow from role-specific dashboards through a centralized API service to the backend, which persists data and returns results.

```mermaid
sequenceDiagram
participant User as "User"
participant Dashboard as "Role Dashboard"
participant APIService as "api.js"
participant API as "main.py"
participant DB as "database.py"
User->>Dashboard : Initiate billing action
Dashboard->>APIService : Call billing endpoint
APIService->>API : HTTP request
API->>DB : Persist/Query financial record
DB-->>API : Result
API-->>APIService : Response
APIService-->>Dashboard : Data
Dashboard-->>User : Updated view
```

**Diagram sources**
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Detailed Component Analysis

### Invoice Management
Invoices represent billed amounts for services rendered. They link to patients, visits, and line items. Key fields include invoice identifiers, patient references, issue dates, due dates, total amounts, tax calculations, discounts, and status.

- Creation: Generated upon service completion or prescription fulfillment.
- Updates: Adjustments for additional services or corrections.
- Statuses: Draft, Issued, Partially Paid, Paid, Overdue, Cancelled.

Billing calculation example pattern:
- Sum line item charges.
- Apply discounts and taxes.
- Compute total payable amount.
- Link to patient and visit records.

Payment reconciliation query pattern:
- Join invoices with payments.
- Group by invoice and compute paid vs outstanding.
- Filter by date range and status.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Payment Processing
Payments capture incoming funds against invoices or general accounts. Fields include payment identifiers, invoice references, amount, method, timestamp, and processor details.

- Methods: Cash, Card, Bank Transfer, Insurance Reimbursement.
- States: Pending, Completed, Failed, Reversed.
- Reconciliation: Match payments to invoices and update balances.

Payment reconciliation flow:
- Receive payment event.
- Validate amount and method.
- Allocate to invoice(s).
- Update invoice status and ledger.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Refund Handling
Refunds reverse or partially return payments. Fields include refund identifiers, linked payment/invoice, reason, amount, and approval status.

- Workflow: Request → Approval → Execution → Confirmation.
- Integrity: Ensure refund does not exceed original payment.
- Audit: Log actor, reason, and timestamps.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Insurance Claims
Insurance claims track third-party reimbursement processes. Fields include claim identifiers, payer info, submission date, approved amount, denial reasons, and status.

- Lifecycle: Submitted → Under Review → Approved/Denied → Reimbursed.
- Integration: Sync with external payer systems via API.
- Reporting: Track approval rates and outstanding claims.

**Section sources**
- [database.py](file://backend/database.py)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Financial Reporting Structures
Reporting aggregates financial data across invoices, payments, refunds, and claims. Common metrics include revenue, outstanding balances, collection rates, and claim turnaround times.

- Aggregations: Daily/Monthly totals, by department, by payer.
- Filters: Date ranges, statuses, categories.
- Outputs: Dashboards, exports, and scheduled reports.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Audit Trails for Financial Transactions
Audit trails ensure traceability and compliance. Each financial operation logs:
- Actor ID and role.
- Action type (create, update, delete).
- Entity type and ID.
- Timestamp and IP/session context.
- Before/after snapshots for critical changes.

Integrity constraints:
- Non-negative amounts where applicable.
- Referential integrity between invoices, payments, refunds, and claims.
- Unique identifiers and versioning for concurrency control.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)

## Dependency Analysis
Financial components depend on the database layer for persistence and the API layer for exposure. Frontend dashboards rely on the API service for interactions.

```mermaid
graph LR
ACD["AccountantDashboard.js"] --> APIJS["api.js"]
AD["AdminDashboard.js"] --> APIJS
DD["DoctorDashboard.js"] --> APIJS
PD["PharmacistDashboard.js"] --> APIJS
RD["ReceptionistDashboard.js"] --> APIJS
UPP["UnifiedPatientProfile.js"] --> APIJS
APIJS --> MAIN["main.py"]
MAIN --> DBPY["database.py"]
```

**Diagram sources**
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [DoctorDashboard.js](file://frontend/src/pages/DoctorDashboard.js)
- [PharmacistDashboard.js](file://frontend/src/pages/PharmacistDashboard.js)
- [ReceptionistDashboard.js](file://frontend/src/pages/ReceptionistDashboard.js)
- [UnifiedPatientProfile.js](file://frontend/src/pages/UnifiedPatientProfile.js)
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Performance Considerations
- Indexing: Create indexes on frequently queried fields such as invoice IDs, patient IDs, payment dates, and claim statuses.
- Pagination: Implement server-side pagination for large datasets like transaction histories.
- Caching: Cache aggregated reports and summary metrics to reduce database load.
- Batch Operations: Use batch inserts/updates for bulk billing and payment processing.
- Connection Pooling: Configure connection pools for efficient database access under high concurrency.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Payment Mismatch: Verify payment allocation logic and reconcile differences between expected and actual amounts.
- Claim Delays: Check integration endpoints and error logs for payer system connectivity issues.
- Report Discrepancies: Validate aggregation queries and ensure consistent filters across dashboards.
- Audit Gaps: Confirm audit logging is enabled and capturing required fields for all financial actions.

Debugging steps:
- Inspect API responses and error messages.
- Review database logs for constraint violations or slow queries.
- Validate frontend state synchronization with backend data.

**Section sources**
- [database.py](file://backend/database.py)
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)

## Conclusion
H1MS2’s financial and billing system integrates robust database schemas, secure API endpoints, and role-specific dashboards to manage invoices, payments, refunds, insurance claims, and reporting. Strong audit trails and integrity constraints ensure compliance and reliability. By following the outlined patterns for billing calculations, reconciliation, and reporting, stakeholders can maintain accurate financial records and generate actionable insights.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Field Definitions Summary
- Invoice: id, patient_id, visit_id, issue_date, due_date, subtotal, tax_amount, discount_amount, total_amount, status, created_at, updated_at.
- Payment: id, invoice_id, amount, method, processor_ref, status, processed_at, created_at.
- Refund: id, payment_id, invoice_id, reason, amount, status, approved_by, processed_at, created_at.
- Insurance Claim: id, payer_id, invoice_id, submitted_at, approved_amount, denied_reason, status, reimbursed_at, created_at.
- Audit Log: id, actor_id, actor_role, action_type, entity_type, entity_id, timestamp, ip_address, session_id, diff_snapshot.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [api.js](file://frontend/src/services/api.js)

### Example Query Patterns
- Billing Calculation: Sum line items, apply discounts/taxes, compute total payable.
- Payment Reconciliation: Join invoices and payments, group by invoice, calculate paid vs outstanding.
- Financial Report Generation: Aggregate totals by date range, filter by status/category, export results.

**Section sources**
- [database.py](file://backend/database.py)
- [AccountantDashboard.js](file://frontend/src/pages/AccountantDashboard.js)
- [AdminDashboard.js](file://frontend/src/pages/AdminDashboard.js)
- [api.js](file://frontend/src/services/api.js)