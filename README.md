# Genius Online Classes - Enterprise EdTech Platform

A production-grade, highly scalable web application for Genius Online Classes.

## Architecture

This project is built using a modern decoupled architecture:
- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion
- **State & Data Fetching**: TanStack Query (React Query) + Context API
- **Routing**: React Router DOM (with Lazy Loading / Code Splitting)
- **Backend (Upcoming)**: Node.js, Express, MongoDB
- **Security**: JWT Auth, Helmet, Rate Limiting (prepared)
- **SEO**: React Helmet Async, JSON-LD Structured Data

## Getting Started

### Prerequisites
- Node.js (v20+)
- npm (v10+)
- Docker (optional, for deployment)

### Installation
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Copy `.env.example` to `.env` and configure your environment variables.
4. Run `npm run dev` to start the Vite development server.

## Deployment Guide

### Option 1: Docker (Recommended)
This project includes a multi-stage `Dockerfile` optimized for production using Nginx.
```bash
docker-compose up -d --build
```
This will spin up the frontend on port 80.

### Option 2: Vercel / Netlify
1. Connect your GitHub repository to Vercel/Netlify.
2. The build command is `npm run build`.
3. The output directory is `dist`.
4. Ensure you set all environment variables from `.env` in the hosting dashboard.

### Option 3: AWS EC2 / DigitalOcean (Nginx + PM2)
1. Run `npm run build` on the server.
2. Copy the `nginx/default.conf` configuration to `/etc/nginx/sites-available/genius`.
3. Link to `sites-enabled` and restart Nginx: `sudo systemctl restart nginx`.

## CI/CD Pipeline
A GitHub Actions workflow is provided in `.github/workflows/deploy.yml`. It automatically lints, builds, and uploads the production artifacts upon every push to the `main` branch.

## Code Quality Standards
- We enforce zero ESLint warnings and zero TypeScript errors on build.
- UI Components must be reusable and rely on the Design Tokens in `src/styles`.
- All API calls must go through the centralized Axios instance in `src/api/axios.js` for automatic token refreshing and error handling.
