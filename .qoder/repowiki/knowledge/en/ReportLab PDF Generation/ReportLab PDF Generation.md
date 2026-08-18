---
kind: external_dependency
name: ReportLab PDF Generation
slug: reportlab
category: external_dependency
category_hints:
    - vendor_identity
scope:
    - '**'
---

Server-side PDF generation library used to produce prescriptions, invoices, medical certificates, lab reports, and discharge summaries. The pdf_service module provides five template functions that render hospital-branded documents in memory and return bytes to the FastAPI endpoints.