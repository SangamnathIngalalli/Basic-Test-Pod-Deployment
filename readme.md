# Project Overview

This project demonstrates how to containerize a Playwright test suite and run it inside Kubernetes using core Kubernetes resources.

The project is designed to help understand the fundamentals of:

- Docker containerization
- Kubernetes Pods
- Kubernetes Deployments
- ConfigMaps
- Services
- Environment variable injection

This project is intended as a learning exercise for Kubernetes fundamentals before moving to production-style Playwright execution using Kubernetes Jobs.

---

# Project Architecture

```
Playwright Test
       │
       ▼
Docker Image
       │
       ▼
Docker Hub
       │
       ▼
Kubernetes Cluster
       │
       ├───────────────┐
       ▼               ▼
 ConfigMap      Deployment
                     │
                     ▼
                    Pod
                     │
                     ▼
             Playwright Test
                     │
                     ▼
                 Test Results
```

---

# Project Structure

```
k8s-playwright-basic-setup/

├── tests/
│   └── sample.spec.ts
│
├── k8s/
│   ├── configmap.yaml
│   ├── pod.yaml
│   ├── deployment.yaml
│   └── service.yaml
│
├── Dockerfile
├── .dockerignore
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

---

# Technologies Used

- Playwright
- TypeScript
- Docker
- Docker Hub
- Kubernetes
- ConfigMaps
- Pods
- Deployments
- Services

---

# Prerequisites

Before starting, ensure you have the following installed:

- Node.js
- npm
- Docker
- Kubernetes (Minikube, Kind, KillerCoda, etc.)
- kubectl

---

# Setup

## 1. Install Dependencies

```bash
npm install
```

Install Playwright browsers.

```bash
npx playwright install chromium
```

---

## 2. Run Tests Locally

```bash
npx playwright test
```

Expected output:

```
1 passed
```

---

## 3. Build Docker Image

```bash
docker build --no-cache -t playwright-runner:v1 .
```

---

## 4. Verify Docker Image

```bash
docker run --rm playwright-runner:v1
```

Expected output:

```
1 passed
```

---

## 5. Push Image to Docker Hub

Login:

```bash
docker login
```

Tag the image:

```bash
docker tag playwright-runner:v1 <dockerhub-username>/playwright-runner:v1
```

Push:

```bash
docker push <dockerhub-username>/playwright-runner:v1
```

---

## 6. Deploy ConfigMap

```bash
kubectl apply -f k8s/configmap.yaml
```

Verify:

```bash
kubectl get configmaps
```

---

## 7. Deploy Pod

```bash
kubectl apply -f k8s/pod.yaml
```

Check Pod status:

```bash
kubectl get pods
```

View logs:

```bash
kubectl logs playwright-pod
```

---

## 8. Deploy Deployment

Delete the standalone Pod first:

```bash
kubectl delete pod playwright-pod
```

Deploy:

```bash
kubectl apply -f k8s/deployment.yaml
```

Verify:

```bash
kubectl get deployments

kubectl get replicasets

kubectl get pods
```

---

## 9. Create Service

```bash
kubectl apply -f k8s/service.yaml
```

Verify:

```bash
kubectl get svc
```

---

# Configuration

Application configuration is stored inside a Kubernetes ConfigMap.

Example:

```yaml
data:
  BASE_URL: "https://playwright.dev"
  TIMEOUT: "30000"
```

The Playwright container reads these values as environment variables.

---

# Kubernetes Resources Used

| Resource | Purpose |
|----------|---------|
| Pod | Runs the Playwright container |
| Deployment | Manages Pods and replicas |
| ConfigMap | Stores configuration values |
| Service | Demonstrates Kubernetes networking |

---

# Concepts Learned

- Building Docker images
- Running Playwright inside containers
- Publishing Docker images
- Creating Kubernetes Pods
- Creating Deployments
- Using ConfigMaps
- Injecting environment variables
- Kubernetes labels and selectors
- Viewing container logs
- Basic Kubernetes networking

---

# Important Note

This project uses a Kubernetes Deployment to demonstrate how Deployments manage Pods.

However, Playwright test execution is a **batch workload**. Since Playwright exits after completing the test suite, a Deployment continuously restarts the container, which eventually results in a `CrashLoopBackOff` state.

In production environments, Playwright test suites are typically executed using **Kubernetes Jobs**, which are designed for workloads that start, complete, and exit successfully.

Future projects will demonstrate Playwright execution using Kubernetes Jobs and CronJobs, which more closely reflect real-world SDET and CI/CD practices.

---

# Future Improvements

- Kubernetes Jobs
- CronJobs
- Secrets
- Multiple environments
- GitHub Actions
- Parallel Playwright execution
- HTML report publishing
- JUnit report generation
- Slack notifications

---

# Author

**Sangamnath Ingalalli**

Learning Kubernetes for SDET and Playwright Automation.