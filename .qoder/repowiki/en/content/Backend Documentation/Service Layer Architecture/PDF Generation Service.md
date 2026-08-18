# PDF Generation Service

<cite>
**Referenced Files in This Document**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [main.py](file://backend/main.py)
- [requirements.txt](file://backend/requirements.txt)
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
This document provides comprehensive documentation for the PDF generation service in H1MS2. It explains how PDFs are created, managed, and delivered across the system, covering template handling, formatting capabilities, API methods for generating reports, medical records, and administrative documents, configuration options for templates and output formats, examples for custom templates and dynamic content insertion, file storage management, error handling strategies, performance optimization techniques, and integration patterns with other components.

## Project Structure
The PDF generation capability is implemented as a backend service and exposed via HTTP endpoints. The frontend integrates through an API client to request PDF generation and handle responses.

- Backend:
  - services/pdf_service.py: Core PDF generation logic, template processing, and output handling.
  - main.py: HTTP server entry point that exposes endpoints used by the frontend and other services.
  - requirements.txt: Python dependencies required by the backend, including any PDF libraries.

- Frontend:
  - src/services/api.js: Client-side API calls to trigger PDF generation and manage responses.

```mermaid
graph TB
subgraph "Frontend"
FE_API["API Client<br/>src/services/api.js"]
end
subgraph "Backend"
APP["HTTP Server<br/>main.py"]
PDF_SVC["PDF Service<br/>services/pdf_service.py"]
STORAGE["File Storage"]
end
FE_API --> APP
APP --> PDF_SVC
PDF_SVC --> STORAGE
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)
- [requirements.txt](file://backend/requirements.txt)

## Core Components
- PDF Service (services/pdf_service.py): Implements the core logic for rendering PDFs from templates, applying styles, inserting dynamic data, and writing outputs to storage or returning bytes.
- HTTP Server (main.py): Defines routes and handlers that accept requests for PDF generation, validate inputs, delegate to the PDF service, and return responses.
- API Client (frontend/src/services/api.js): Provides functions to call backend endpoints for generating different types of PDFs and handles success/error flows.
- Dependencies (backend/requirements.txt): Lists Python packages required by the backend, including any PDF generation libraries.

Key responsibilities:
- Template resolution and validation
- Data binding and dynamic content insertion
- Styling and formatting control
- Output format selection (e.g., A4, letter)
- File naming, storage, and retrieval
- Error handling and logging

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)
- [requirements.txt](file://backend/requirements.txt)

## Architecture Overview
The PDF generation workflow follows a clear sequence: the frontend invokes an endpoint, the server validates and routes the request to the PDF service, which processes templates and data, then returns the generated PDF or stores it and provides a download link.

```mermaid
sequenceDiagram
participant FE as "Frontend API Client"
participant APP as "HTTP Server"
participant SVC as "PDF Service"
participant FS as "File Storage"
FE->>APP : "POST /generate/report"
APP->>APP : "Validate request payload"
APP->>SVC : "RenderReport(data, template)"
SVC->>SVC : "Resolve template and apply styles"
SVC->>FS : "Write PDF bytes to storage"
FS-->>SVC : "File path or URL"
SVC-->>APP : "PDF metadata or bytes"
APP-->>FE : "Response with download link or binary"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

## Detailed Component Analysis

### PDF Service (services/pdf_service.py)
Responsibilities:
- Template loading and caching
- Data interpolation and dynamic content insertion
- Style application and layout formatting
- Output generation and storage
- Error handling and diagnostics

Common operations:
- render_report(data, template_id, options)
- render_medical_record(patient_data, template_id, options)
- render_admin_document(admin_data, template_id, options)
- get_template(template_id)
- save_pdf(bytes, filename, directory)
- list_templates()

Template handling mechanisms:
- Template registry mapping IDs to template files or embedded definitions
- Placeholder substitution using structured data payloads
- Conditional sections based on data fields
- Page size and orientation configuration

Styling and formatting:
- Font selection and sizes
- Margins and spacing controls
- Header/footer injection
- Table and chart rendering support

Output formats:
- Standard page sizes (A4, Letter)
- Orientation (portrait, landscape)
- Binary response or saved file path

Error handling:
- Missing template errors
- Invalid data schema errors
- Rendering failures and retries
- Logging and diagnostic messages

```mermaid
flowchart TD
Start(["Start Render"]) --> LoadTemplate["Load Template by ID"]
LoadTemplate --> TemplateFound{"Template Found?"}
TemplateFound --> |No| ErrMissing["Return 'Template Not Found' Error"]
TemplateFound --> |Yes| ValidateData["Validate Input Data Schema"]
ValidateData --> DataValid{"Data Valid?"}
DataValid --> |No| ErrSchema["Return 'Invalid Data' Error"]
DataValid --> |Yes| ApplyStyles["Apply Styles and Layout Options"]
ApplyStyles --> InsertContent["Insert Dynamic Content"]
InsertContent --> GeneratePDF["Generate PDF Bytes"]
GeneratePDF --> SaveOrReturn{"Save to Storage?"}
SaveOrReturn --> |Yes| Save["Write to File Storage"]
Save --> ReturnMeta["Return Metadata/URL"]
SaveOrReturn --> |No| ReturnBytes["Return PDF Bytes"]
ErrMissing --> End(["End"])
ErrSchema --> End
ReturnMeta --> End
ReturnBytes --> End
```

**Diagram sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### HTTP Server (main.py)
Responsibilities:
- Define endpoints for report, medical record, and administrative document generation
- Parse and validate incoming JSON payloads
- Delegate to PDF service for rendering
- Return appropriate responses (binary PDF or metadata)

Endpoints typically include:
- POST /generate/report
- POST /generate/medical-record
- POST /generate/admin-document
- GET /templates/list
- GET /templates/{id}

Request/response patterns:
- Request body includes template_id, data object, and optional styling options
- Response either contains PDF bytes with proper headers or a JSON object with download URLs

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant APP as "HTTP Server"
participant SVC as "PDF Service"
FE->>APP : "POST /generate/report {template_id, data, options}"
APP->>APP : "Parse and validate payload"
APP->>SVC : "render_report(data, template_id, options)"
SVC-->>APP : "PDF bytes or metadata"
APP-->>FE : "200 OK with PDF or JSON"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [main.py](file://backend/main.py)

### Frontend API Client (frontend/src/services/api.js)
Responsibilities:
- Provide typed functions to call backend endpoints
- Handle success and error responses
- Trigger downloads or display notifications

Typical functions:
- generateReport(payload)
- generateMedicalRecord(payload)
- generateAdminDocument(payload)
- fetchTemplates()

Integration patterns:
- Centralized error handling and retry logic
- Progress indicators for long-running requests
- Caching of template lists to reduce network calls

**Section sources**
- [api.js](file://frontend/src/services/api.js)

### Dependencies (backend/requirements.txt)
Responsibilities:
- Declare Python packages required by the backend
- Include PDF generation libraries and utilities

Common categories:
- PDF rendering engines
- Template processing libraries
- HTTP server framework
- File I/O utilities

**Section sources**
- [requirements.txt](file://backend/requirements.txt)

## Dependency Analysis
The PDF service depends on template resolution, data validation, styling engines, and file storage. The HTTP server depends on the PDF service and input validation utilities. The frontend depends on the API client module to interact with the backend.

```mermaid
graph LR
FE_API["Frontend API Client<br/>api.js"] --> APP["HTTP Server<br/>main.py"]
APP --> PDF_SVC["PDF Service<br/>pdf_service.py"]
PDF_SVC --> TEMPLATES["Template Registry"]
PDF_SVC --> STYLING["Style Engine"]
PDF_SVC --> STORAGE["File Storage"]
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Template caching: Cache resolved templates to avoid repeated parsing.
- Batch rendering: Support multiple documents per request when feasible.
- Streaming responses: Stream large PDFs to reduce memory usage.
- Asynchronous processing: Offload heavy rendering tasks to background workers.
- Resource limits: Enforce maximum payload sizes and timeouts.
- Storage optimization: Use efficient file naming and directory structures.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Template not found: Verify template IDs and ensure templates are registered.
- Invalid data schema: Validate payloads against expected schemas before rendering.
- Rendering failures: Check logs for stack traces and environment-specific errors.
- Storage write errors: Ensure permissions and disk space are adequate.
- Slow responses: Profile rendering steps and consider caching or async processing.

Diagnostic steps:
- Enable detailed logging in the PDF service.
- Inspect request payloads and template contents.
- Test with minimal datasets to isolate issues.
- Monitor resource usage during rendering.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)
- [main.py](file://backend/main.py)

## Conclusion
The PDF generation service in H1MS2 provides a robust, configurable, and scalable solution for creating reports, medical records, and administrative documents. By leveraging template-based rendering, dynamic content insertion, and flexible styling options, it supports diverse use cases while maintaining performance and reliability. Proper error handling, caching, and asynchronous processing further enhance its effectiveness in production environments.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### API Methods Reference
- POST /generate/report
  - Purpose: Generate a standard report PDF.
  - Inputs: template_id, data, options.
  - Outputs: PDF bytes or metadata with download URL.

- POST /generate/medical-record
  - Purpose: Generate a medical record PDF.
  - Inputs: patient_data, template_id, options.
  - Outputs: PDF bytes or metadata with download URL.

- POST /generate/admin-document
  - Purpose: Generate an administrative document PDF.
  - Inputs: admin_data, template_id, options.
  - Outputs: PDF bytes or metadata with download URL.

- GET /templates/list
  - Purpose: List available templates.
  - Outputs: Array of template metadata.

- GET /templates/{id}
  - Purpose: Retrieve a specific template definition.
  - Outputs: Template structure and placeholders.

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

### Configuration Options
- Template settings:
  - template_id: Identifier for the template to use.
  - placeholders: Mapping of placeholder names to values.
  - conditional_sections: Boolean flags for dynamic sections.

- Styling options:
  - page_size: A4, Letter, etc.
  - orientation: portrait, landscape.
  - margins: top, right, bottom, left.
  - fonts: font family and sizes.

- Output options:
  - format: binary or file path.
  - storage_directory: Target folder for saved files.
  - filename_pattern: Naming convention for generated files.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### Examples: Custom Templates and Dynamic Content
- Creating a custom template:
  - Define placeholders for dynamic fields.
  - Organize sections for conditional rendering.
  - Register the template with the template registry.

- Handling dynamic content insertion:
  - Map data objects to placeholders.
  - Use conditional logic for variable sections.
  - Validate data completeness before rendering.

- Managing file storage:
  - Choose between returning bytes vs saving to disk.
  - Implement consistent naming conventions.
  - Clean up temporary files after delivery.

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### Integration Patterns
- With authentication:
  - Validate user roles before allowing PDF generation.
  - Attach audit metadata to generated files.

- With reporting systems:
  - Integrate with scheduling for periodic reports.
  - Store historical versions for compliance.

- With messaging:
  - Notify users upon completion.
  - Send links to generated PDFs via email or chat.

**Section sources**
- [main.py](file://backend/main.py)
- [api.js](file://frontend/src/services/api.js)