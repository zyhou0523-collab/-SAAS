# Local Scripts

These scripts are lightweight helpers for the current preview baseline.

- `start-preview.ps1` starts the Node preview API on port `8080` and the frontend preview on port `5188`.
- `check-preview.ps1` checks the preview web page, preview API health endpoint, and JavaScript syntax.

They do not start the formal Spring Boot backend. The real backend still requires JDK 17, Maven, MySQL, and the `backend/sql` scripts.
