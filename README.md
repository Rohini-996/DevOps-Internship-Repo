# Node.js CI/CD Pipeline

A simple Node.js application with an automated CI/CD pipeline using GitHub Actions and Docker.

## Tech Stack
- Node.js
- Docker
- GitHub Actions
- Docker Hub

## Project Setup
1. Create a simple Node.js application.
2. Create a `Dockerfile` to containerize the application.
3. Configure GitHub Actions workflow in `.github/workflows/main.yml`.

## CI/CD Workflow
1. Trigger pipeline on push to `main`.
2. Run application tests.
3. Build Docker image.
4. Push Docker image to Docker Hub.

## Run Locally

```bash
docker pull YOUR_DOCKERHUB_USERNAME/nodejs-app:latest
docker run -d -p 3000:3000 YOUR_DOCKERHUB_USERNAME/nodejs-app:latest
```

Open: `http://localhost:3000`

## GitHub Secrets
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

## Author
Rohini Divekar
