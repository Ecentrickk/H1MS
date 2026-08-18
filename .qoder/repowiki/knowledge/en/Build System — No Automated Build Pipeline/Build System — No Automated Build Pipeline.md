---
kind: build_system
name: Build System — No Automated Build Pipeline
category: build_system
scope:
    - '**'
source_files:
    - backend/requirements.txt
    - frontend/package.json
---

This repository does not contain an automated build system. There are no Makefiles, Dockerfiles, docker-compose files, CI configuration (GitHub Actions, GitLab CI, Jenkins, etc.), or build scripts anywhere in the project. The backend and frontend are managed as separate npm/Python projects with their own dependency manifests but no shared build orchestration.

- Backend: Dependencies are pinned in `backend/requirements.txt` (FastAPI, Uvicorn, Motor, PyMongo, PyJWT, etc.) and would be installed via `pip install -r requirements.txt`. The entry point is `backend/main.py`, run directly with Uvicorn.
- Frontend: Dependencies and scripts are defined in `frontend/package.json` using Create React App (`react-scripts`). Standard commands are available (`npm start`, `npm build`, `npm test`, `npm eject`) but there is no custom build pipeline beyond CRA's defaults.
- No cross-compilation, containerization, release automation, or versioning strategy is present in this branch.

Development appears to be done by running each side locally from its own directory without a unified build step.