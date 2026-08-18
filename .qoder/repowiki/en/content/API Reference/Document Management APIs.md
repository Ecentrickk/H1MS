# Document Management APIs

<cite>
**Referenced Files in This Document**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)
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

## Introduction
This document provides API documentation for document management endpoints focused on PDF generation and document handling. It covers:
- PDF creation endpoints and template processing
- Document storage operations (upload, retrieval, and management)
- HTTP methods, URL patterns, request/response schemas
- Examples of report generation, document templates, and file management workflows

The backend is implemented in Python with a web framework that exposes RESTful endpoints. The frontend integrates with these endpoints via an API service layer.

## Project Structure
The project consists of a Python backend and a JavaScript frontend. Key backend modules include the application entry point, PDF service, WhatsApp service, and database utilities. The frontend contains UI components and an API client used to interact with backend endpoints.

```mermaid
graph TB
subgraph "Backend"
main["main.py"]
pdf_svc["services/pdf_service.py"]
whatsapp_svc["services/whatsapp_service.py"]
db["database.py"]
end
subgraph "Frontend"
api_client["src/services/api.js"]
ui["Components & Pages"]
end
ui --> api_client
api_client --> main
main --> pdf_svc
main --> whatsapp_svc
main --> db
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)

## Core Components
- Application Entry Point: Defines routes and handles requests for document and PDF operations.
- PDF Service: Generates PDFs from templates and data payloads.
- Database Utilities: Provides persistence helpers for documents and metadata.
- Frontend API Client: Encapsulates HTTP calls to backend endpoints for document and PDF tasks.

Key responsibilities:
- Route registration for document upload, retrieval, and PDF generation
- Template rendering and PDF output
- File I/O and storage management
- Error handling and response formatting

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)

## Architecture Overview
The system follows a layered architecture:
- Frontend API client sends HTTP requests to backend routes.
- Backend routes orchestrate business logic by calling services.
- PDF service renders templates into PDFs.
- Database utilities manage persistent storage for documents and metadata.

```mermaid
sequenceDiagram
participant FE as "Frontend API Client"
participant BE as "Backend Routes"
participant PS as "PDF Service"
participant DB as "Database Utilities"
FE->>BE : "POST /api/documents/generate-pdf"
BE->>PS : "render_template(data, template)"
PS-->>BE : "PDF bytes"
BE->>DB : "store_document(pdf_bytes, metadata)"
DB-->>BE : "document_id"
BE-->>FE : "{status : success, document_id}"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [api.js](file://frontend/src/services/api.js)

## Detailed Component Analysis

### PDF Generation Endpoints
Endpoints for creating PDFs from templates and data:
- Method: POST
- URL Pattern: /api/documents/generate-pdf
- Request Schema:
  - template_name: string
  - data: object (template variables)
  - options: object (optional; layout, margins, etc.)
- Response Schema:
  - status: string ("success" | "error")
  - document_id: string (on success)
  - error: string (on failure)

Workflow:
- Validate input payload
- Resolve template by name
- Render template with provided data
- Generate PDF bytes
- Persist document and return identifier

```mermaid
flowchart TD
Start(["Request Received"]) --> Validate["Validate Payload"]
Validate --> Valid{"Valid?"}
Valid --> |No| ReturnError["Return 400 Bad Request"]
Valid --> |Yes| LoadTemplate["Load Template"]
LoadTemplate --> Render["Render Template"]
Render --> GeneratePDF["Generate PDF Bytes"]
GeneratePDF --> Store["Store Document"]
Store --> Success["Return {status, document_id}"]
ReturnError --> End(["End"])
Success --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)

### Document Upload Endpoints
Endpoints for uploading files and storing them:
- Method: POST
- URL Pattern: /api/documents/upload
- Request Schema:
  - file: binary (multipart/form-data)
  - metadata: object (optional; title, tags, description)
- Response Schema:
  - status: string ("success" | "error")
  - document_id: string (on success)
  - error: string (on failure)

Workflow:
- Receive multipart file upload
- Validate file type and size
- Save file to storage
- Persist metadata
- Return document identifier

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant BE as "Backend Routes"
participant FS as "File Storage"
participant DB as "Database Utilities"
FE->>BE : "POST /api/documents/upload (multipart)"
BE->>FS : "Save file"
FS-->>BE : "file_path"
BE->>DB : "Persist metadata"
DB-->>BE : "document_id"
BE-->>FE : "{status : success, document_id}"
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

### Document Retrieval Endpoints
Endpoints for retrieving stored documents:
- Method: GET
- URL Pattern: /api/documents/{document_id}
- Response Schema:
  - status: string ("success" | "error")
  - file_url: string (on success)
  - error: string (on failure)

Workflow:
- Parse document_id from path
- Locate stored file
- Stream or serve file content
- Handle missing or invalid IDs

```mermaid
flowchart TD
Start(["GET /api/documents/{id}"]) --> ParseID["Parse document_id"]
ParseID --> Exists{"Document exists?"}
Exists --> |No| NotFound["Return 404 Not Found"]
Exists --> |Yes| Serve["Serve File Content"]
Serve --> Success["Return 200 OK with file"]
NotFound --> End(["End"])
Success --> End
```

**Diagram sources**
- [main.py](file://backend/main.py)

**Section sources**
- [main.py](file://backend/main.py)

### Template Processing
Template processing supports:
- Template resolution by name
- Variable substitution using provided data
- Optional layout and rendering options

Responsibilities:
- Validate template existence
- Apply data mapping
- Produce intermediate representation for PDF generation

```mermaid
classDiagram
class TemplateProcessor {
+resolve_template(name) Template
+apply_variables(template, data) RenderedTemplate
+validate_options(options) bool
}
class PDFService {
+render_template(data, template) bytes
+generate_pdf(rendered) bytes
}
TemplateProcessor <.. PDFService : "uses"
```

**Diagram sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

**Section sources**
- [pdf_service.py](file://backend/services/pdf_service.py)

### Report Generation Example
A typical report generation workflow:
- Frontend constructs a payload with template name and data
- Backend validates and renders the template
- PDF is generated and stored
- Frontend receives a document identifier for later retrieval

```mermaid
sequenceDiagram
participant FE as "Frontend"
participant API as "API Client"
participant BE as "Backend Routes"
participant PS as "PDF Service"
participant DB as "Database Utilities"
FE->>API : "generateReport({template, data})"
API->>BE : "POST /api/documents/generate-pdf"
BE->>PS : "render_template(data, template)"
PS-->>BE : "PDF bytes"
BE->>DB : "store_document(pdf_bytes, metadata)"
DB-->>BE : "document_id"
BE-->>API : "{status, document_id}"
API-->>FE : "Success with document_id"
```

**Diagram sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

**Section sources**
- [api.js](file://frontend/src/services/api.js)
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

### File Management Workflow
File management includes upload, retrieval, and optional deletion:
- Upload: Accepts multipart form data, validates, stores, and persists metadata
- Retrieve: Serves stored files by document ID
- Delete: Removes file and metadata if supported

```mermaid
flowchart TD
Start(["File Management"]) --> Upload["Upload File"]
Upload --> Validate["Validate Type & Size"]
Validate --> Store["Store File & Metadata"]
Store --> Retrieve["Retrieve by ID"]
Retrieve --> Serve["Stream File Content"]
Serve --> End(["End"])
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

**Section sources**
- [main.py](file://backend/main.py)
- [database.py](file://backend/database.py)

## Dependency Analysis
The backend modules depend on each other as follows:
- main.py defines routes and orchestrates services
- pdf_service.py depends on template processing and PDF generation libraries
- database.py provides persistence utilities used by routes and services
- Frontend api.js encapsulates HTTP calls to backend endpoints

```mermaid
graph TB
main["main.py"] --> pdf_svc["pdf_service.py"]
main --> db["database.py"]
main --> whatsapp["whatsapp_service.py"]
api["api.js"] --> main
```

**Diagram sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [api.js](file://frontend/src/services/api.js)

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)
- [whatsapp_service.py](file://backend/services/whatsapp_service.py)
- [api.js](file://frontend/src/services/api.js)

## Performance Considerations
- Use streaming responses for large file downloads to reduce memory usage
- Cache frequently accessed templates to avoid repeated parsing
- Implement pagination for listing documents when the dataset grows
- Validate and sanitize inputs early to prevent unnecessary processing
- Consider asynchronous processing for heavy PDF generation tasks

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Invalid template name: Ensure template names match registered templates
- Missing data fields: Verify required variables are present in the payload
- File upload failures: Check file type restrictions and size limits
- Retrieval errors: Confirm document IDs exist and are accessible

Debugging steps:
- Inspect request payloads and headers
- Review server logs for error traces
- Validate template syntax and variable mappings
- Test file storage permissions and paths

**Section sources**
- [main.py](file://backend/main.py)
- [pdf_service.py](file://backend/services/pdf_service.py)
- [database.py](file://backend/database.py)

## Conclusion
The document management APIs provide robust endpoints for PDF generation, template processing, and file operations. By following the documented schemas and workflows, developers can integrate report generation and document handling seamlessly into their applications. Proper validation, error handling, and performance optimizations ensure reliable operation at scale.

[No sources needed since this section summarizes without analyzing specific files]