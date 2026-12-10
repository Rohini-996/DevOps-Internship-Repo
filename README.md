# Node.js CI/CD Pipeline

<img width="1912" height="941" alt="Task 1-App" src="https://github.com/user-attachments/assets/b839f992-2aa1-4790-b242-5c9d4a11aac4" />

```
Health endpoint: http://localhost:3000/health
```
<img width="1912" height="202" alt="Task-1-Health" src="https://github.com/user-attachments/assets/c1571b61-d31c-4327-b04e-9b1f5f7c9533" />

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
