---
description: Launch the full stack site using Docker Compose
---

This workflow launches the backend, frontend, database, and nginx proxy.

1. Ensure you have a `.env` file (copy from `.env.example` if needed).
2. Launch the services:

```bash
docker-compose up --build
```

The services will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/docs
- Nginx (Main Entry): http://localhost:80
