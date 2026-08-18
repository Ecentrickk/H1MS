---
kind: external_dependency
name: JWT Authentication
slug: jwt-pyjwt
category: external_dependency
category_hints:
    - auth_protocol
scope:
    - '**'
---

HS256-signed JSON Web Tokens issued at login with a 12-hour expiry. Tokens are passed in the Authorization header as Bearer tokens and decoded by get_current_user dependency. Secret is read from JWT_SECRET env var; default fallback is a hardcoded value.