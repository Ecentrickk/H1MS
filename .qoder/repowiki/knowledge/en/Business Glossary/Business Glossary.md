---
kind: business_term
name: Business Glossary
category: business_term
scope:
    - '**'
---

### H1MS
- Definition：Hospital Management & EMR System — the project's internal name for the integrated hospital information system covering OPD/IPD, consultations, pharmacy, billing, lab, and admin workflows.
- Aliases：H1MS Hospital Management & EMR System

### UHID
- Definition：Unique Health Identifier — a patient's permanent hospital ID used across all modules (registration, consultations, billing, lab, pharmacy).
- Aliases：unique health identifier

### OPD
- Definition：Outpatient Department — walk-in or scheduled clinic visits handled through appointment scheduling and consultation workflow without admission.
- Aliases：outpatient

### IPD
- Definition：Inpatient Department — admitted patient care involving ward/bed assignment, treatment summary, and discharge process.
- Aliases：inpatient

### ICD code
- Definition：International Classification of Diseases code used to standardize diagnosis entries in consultations.
- Aliases：icd_code

### e-Prescription
- Definition：Digitally signed electronic prescription generated after a consultation, rendered as a PDF with doctor signature block and medical registration number.
- Aliases：electronic prescription、digital prescription

### Tariff system
- Definition：Pricing catalog for hospital services and items used to generate invoices and billing line items.
- Aliases：tariffs

### Token number
- Definition：A sequential queue token assigned to each OPD appointment for patient flow management at the reception desk.
- Aliases：token

### Audit log
- Definition：Immutable record of user actions (login, consults, admissions, etc.) stored in the audit_logs collection for compliance and telemetry.
- Aliases：audit_logs

### WhatsApp notification engine
- Definition：Internal notification subsystem that logs simulated WhatsApp messages for events like appointment booking, prescription signing, lab report readiness, admission, and billing receipts. Currently in-memory only, not connected to an external WhatsApp API.
- Aliases：whatsapp_service、wa notifications
