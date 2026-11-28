<div align="center">

# Week 21 — Deployment, Docker, PM2, and CI/CD Practice

**Docker · Containers · Nginx · PM2/Caddy · GitHub Actions · Production Frontend**

This week moves from application code to deployment and operations with focused exercises for containerizing apps, serving production builds, managing processes, and automating deployment.

</div>

---

## Projects

| Folder | Purpose |
| --- | --- |
| [`practice-Docker-Node`](practice-Docker-Node) | Minimal Express server packaged with a simple Dockerfile |
| [`Docker files/Backend Dockerizing`](Docker%20files/Backend%20Dockerizing) | Express hello-world API containerized with Node 22 Alpine |
| [`Docker files/Frontend Dockerizing`](Docker%20files/Frontend%20Dockerizing) | React + Vite frontend run inside a Docker container |
| [`Docker files/FullStack Dockerization`](Docker%20files/FullStack%20Dockerization) | Full-stack Docker experiment with separate backend and frontend Dockerfiles |
| [`frontend-prod`](frontend-prod) | React + Vite frontend with an Axios API layer for auth and project endpoints |
| [`pm2-caddy`](pm2-caddy) | Small Express app used to practice process management and crash/restart behavior |
| [`practice-github-actions`](practice-github-actions) | Express app with Jest/Supertest coverage and a GitHub Actions test/deploy workflow |

## Quick start

Most folders are independent projects. Open the folder you want and follow its README or run the normal package commands:

```bash
cd practice-Docker-Node
npm install
npm start
```

For Docker examples, build and run the image from inside the relevant folder:

```bash
cd "Docker files/Backend Dockerizing"
docker build -t backend-docker .
docker run -p 3000:3000 backend-docker
```

For the GitHub Actions exercise, run the app tests locally from `practice-github-actions/app`:

```bash
cd practice-github-actions/app
npm install
npm test
```

## Notes

- `Docker files/FullStack Dockerization` is a learning scaffold. The frontend uses a multi-stage Vite-to-Nginx build, while the backend and Compose files are still minimal and should be reviewed before production use.
- `frontend-prod` contains reusable Axios interceptors and service modules, but the visible `App.jsx` is still largely the Vite starter UI.
- The deployment workflow expects a `RENDER_DEPLOY_HOOK` secret in GitHub for the production deploy step.

<div align="center">

For contribution guidelines, see the repository's [CONTRIBUTING.md](../CONTRIBUTING.md). For licensing details, see the [LICENSE](../LICENSE).

</div>
