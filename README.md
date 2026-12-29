
# Automated CI/CD Pipeline with Docker and GitHub Actions

A Node.js application with an automated Continuous Integration and Continuous Deployment (CI/CD) pipeline using GitHub Actions and Docker.

Every push to the `main` branch automatically runs application tests, builds a Docker image, and publishes it to Docker Hub.

## Project Overview

This project demonstrates how to automate application testing, Docker image building, and publishing using GitHub Actions.

## Technologies Used

- Node.js 24
- Express.js
- Docker
- Docker Hub
- Git and GitHub
- GitHub Actions
- Supertest
- Node.js Test Runner

## Project Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Actions Workflow
    |
    +----------------------+
    |                      |
    v                      v
Install Dependencies   Run Tests
    |                      |
    +----------+-----------+
               |
               v
       Docker Build
               |
               v
        Docker Hub
               |
         +-----+-----+
         |           |
         v           v
       latest     Commit SHA
```

## CI/CD Pipeline

The GitHub Actions workflow performs these steps:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Runs automated application tests.
5. Authenticates with Docker Hub using GitHub Secrets.
6. Builds the Docker image.
7. Publishes the Docker image to Docker Hub.

Docker publishing is restricted to pushes and manual runs on the `main` branch. Pull requests run tests without publishing images.

## Automated Testing

The application includes three automated tests:

- Homepage returns HTTP 200.
- Health endpoint returns a healthy status.
- Unknown routes return HTTP 404.

Run tests locally:

```bash
npm install
npm test
```

## Run Locally

Clone the repository:

```bash
git clone https://github.com/hitz-web/devops-cicd-aws.git
```

Navigate into the project:

```bash
cd devops-cicd-aws
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

Health endpoint:

```text
http://localhost:3000/health
```

## Run with Docker

Pull the published image:

```bash
docker pull hitz10/devops-cicd-app:latest
```

Run the container:

```bash
docker run -d \
  --name devops-cicd-container \
  -p 3000:3000 \
  hitz10/devops-cicd-app:latest
```

Open:

```text
http://localhost:3000
```

Stop the container:

```bash
docker stop devops-cicd-container
```

Remove the container:

```bash
docker rm devops-cicd-container
```

## Docker Hub

Docker image repository:

https://hub.docker.com/r/hitz10/devops-cicd-app

Pull command:

```bash
docker pull hitz10/devops-cicd-app:latest
```

## GitHub Actions Secrets

The following repository secrets are used for Docker Hub authentication:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Sensitive credentials are stored in GitHub Actions Secrets and are not included in the source code.

## Key Features

- Automated CI pipeline.
- Automated application testing.
- Docker containerization.
- Automated Docker image publishing.
- GitHub Actions integration.
- Versioned Docker images using commit SHA tags.
- Health check endpoint.

## Future Improvements

- Deploy the application to a cloud server.
- Add automated deployment.
- Add monitoring and logging.
- Implement container security scanning.

## Author

Hitesh Sonawane

GitHub: https://github.com/hitz-web
