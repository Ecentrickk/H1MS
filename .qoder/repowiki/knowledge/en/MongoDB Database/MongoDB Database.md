---
kind: external_dependency
name: MongoDB Database
slug: mongodb
category: external_dependency
category_hints:
    - vendor_identity
scope:
    - '**'
---

Primary data store for H1MS, accessed via Motor async driver and PyMongo. Connection string and database name are read from environment variables MONGO_URL and DB_NAME. All collections (users, patients, appointments, prescriptions, lab_reports, invoices, inventory, audit_logs, whatsapp_logs) are seeded with demo data on startup.