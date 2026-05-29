# CodeHire - Developer Hiring & Coding Assessment Platform

> A comprehensive technical assessment and recruitment platform inspired by HackerRank, LeetCode, and Codeforces.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-FF4438?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

## 📋 Overview

CodeHire is a full-stack developer hiring and coding assessment platform that enables companies to assess technical talent through coding challenges, MCQ assessments, and real-time coding contests. Built with enterprise-grade architecture, it features anti-cheating detection, WebSocket-powered live rankings, and comprehensive analytics dashboards.

### Key Capabilities

- **Coding Challenges** — 100+ problems across multiple difficulty levels with real-time code execution via Judge0 API
- **Live Contests** — Timed competitive programming events with real-time leaderboards
- **MCQ Assessments** — Multiple-choice tests with automated scoring
- **Company Dashboard** — Recruiter tools for candidate tracking, resume management, and interview scheduling
- **Anti-Cheating System** — Plagiarism detection via shingling algorithm and submission pattern analysis
- **Admin Analytics** — Platform-wide metrics, user management, and growth tracking

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Client Layer                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────┐  │
│  │  Next.js │  │ Tailwind │  │   Framer Motion /    │  │
│  │  (React) │  │   CSS    │  │    Recharts Charts   │  │
│  └──────────┘  └──────────┘  └──────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                    API Layer                             │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Next.js API Routes (REST)                │  │
│  │  Auth │ Challenges │ Submissions │ Contests      │  │
│  │  Admin │ Company │ Assessments │ Interviews      │  │
│  └──────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                  Service Layer                           │
│  ┌──────────┐  ┌──────────┐  ┌─────────────────────┐  │
│  │   JWT    │  │  Judge0  │  │   Redis Cache +      │  │
│  │   Auth   │  │  Code Ex │  │   WebSocket Pub/Sub  │  │
│  └──────────┘  └──────────┘  └─────────────────────┘  │
├─────────────────────────────────────────────────────────┤
│                   Data Layer                             │
│  ┌────────────────┐  ┌────────────┐  ┌───────────────┐ │
│  │   PostgreSQL   │  │   Redis    │  │     S3 /      │ │
│  │   (Prisma ORM) │  │  (Session) │  │  File Storage │ │
│  └────────────────┘  └────────────┘  └───────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- PostgreSQL 16 (or use Docker image)
- Redis 7 (or use Docker image)

### Development Setup

```bash
# Clone the repository
git clone https://github.com/your-org/codehire.git
cd codehire

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start required services (PostgreSQL, Redis, Judge0)
docker-compose -f docker/docker-compose.yml up -d postgres redis judge0

# Push database schema and seed data
npx prisma db push
npx prisma db seed

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`.

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@codehire.com | admin123 |
| Recruiter | recruiter@google.com | password123 |
| Candidate | alice@example.com | password123 |
| Candidate | bob@example.com | password123 |

## 🐳 Docker Deployment

### Development (full stack with Docker)

```bash
docker-compose -f docker/docker-compose.yml up --build
```

### Production Deployment

```bash
docker-compose -f docker/production.yml up -d --build
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@localhost:5432/codehire` |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `JWT_SECRET` | JWT signing secret | (required) |
| `NEXTAUTH_SECRET` | NextAuth encryption secret | (required) |
| `JUDGE0_API_URL` | Judge0 API endpoint | `http://localhost:2358` |
| `RATE_LIMIT_WINDOW` | Rate limit window (seconds) | `60` |
| `RATE_LIMIT_MAX` | Max requests per window | `100` |

## 📁 Project Structure

```
├── docker/                    # Docker configuration
│   ├── Dockerfile            # Production build
│   ├── Dockerfile.dev        # Development build
│   ├── docker-compose.yml    # Dev services
│   ├── production.yml        # Production stack
│   └── nginx.conf            # Reverse proxy config
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Seed data
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── (auth)/          # Auth pages (login, register)
│   │   ├── (dashboard)/     # Main app pages
│   │   ├── admin/           # Admin panel
│   │   ├── company/         # Recruiter dashboard
│   │   ├── editor/          # Standalone code editor
│   │   └── api/             # REST API routes
│   ├── components/
│   │   ├── ui/              # Reusable UI primitives
│   │   ├── editor/          # Code editor components
│   │   ├── challenges/      # Challenge components
│   │   ├── contests/        # Contest components
│   │   ├── layout/          # Layout components
│   │   ├── admin/           # Admin components
│   │   ├── company/         # Company components
│   │   └── assessments/     # Assessment components
│   ├── lib/
│   │   ├── prisma.ts        # Database client
│   │   ├── redis.ts         # Redis client + cache
│   │   ├── auth.ts          # JWT & auth utilities
│   │   ├── judge0.ts        # Judge0 API client
│   │   └── plagiarism.ts    # Plagiarism detection
│   ├── hooks/               # Custom React hooks
│   ├── store/               # Zustand state stores
│   ├── types/               # TypeScript definitions
│   ├── middleware.ts         # Route protection
│   └── ws-server.js         # WebSocket server
└── public/                  # Static assets
```

## 🎯 Features

### For Candidates

| Feature | Description |
|---------|-------------|
| **Code Editor** | Full-featured editor with syntax highlighting, multiple languages, and real-time execution |
| **Challenges** | 100+ coding problems across EASY, MEDIUM, HARD, and EXPERT difficulty levels |
| **Live Contests** | Timed competitive programming events with real-time leaderboards |
| **Profile** | Comprehensive profile with skills, certifications, and submission history |
| **Leaderboard** | Global and contest-specific rankings |
| **MCQ Assessments** | Multiple-choice tests with instant scoring |

### For Recruiters

| Feature | Description |
|---------|-------------|
| **Hiring Dashboard** | Post jobs, review candidates, and track hiring pipeline |
| **Candidate Search** | Filter candidates by skills, scores, and assessment results |
| **Interview Scheduling** | Schedule and manage technical interviews |
| **Resume Management** | Upload and parse candidate resumes |
| **Assessment Builder** | Create custom MCQ assessments |

### For Administrators

| Feature | Description |
|---------|-------------|
| **Analytics** | Platform-wide metrics, user growth, challenge completion rates |
| **Challenge Management** | Create, edit, and publish coding challenges |
| **Contest Management** | Schedule and manage coding contests |
| **User Management** | Manage users, roles, and account status |
| **Anti-Cheating** | Plagiarism detection and submission pattern analysis |

## 🔒 Security

- **JWT Authentication** — Stateless token-based authentication with configurable expiry
- **Role-Based Access Control** — ADMIN, RECRUITER, and CANDIDATE roles with route-level protection
- **Password Security** — bcrypt password hashing with 12 rounds
- **Rate Limiting** — Redis-based rate limiting on API endpoints
- **SQL Injection Prevention** — Prisma ORM with parameterized queries
- **XSS Protection** — Input sanitization and Content Security Policy headers
- **Audit Logging** — All administrative actions are logged

## ⚡ Performance

- **Redis Caching** — Frequently accessed data cached with configurable TTL
- **Database Indexing** — Optimized indexes on query patterns
- **Code Execution Queue** — Asynchronous Judge0 submission processing
- **WebSocket Live Updates** — Real-time leaderboard and submission updates
- **Image Optimization** — Next.js built-in image optimization
- **Response Compression** — Gzip compression via nginx

## 🛠 Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with class-variance-authority
- **State:** Zustand
- **Forms:** react-hook-form with zod validation
- **Charts:** Recharts
- **Animations:** Framer Motion

### Backend
- **Runtime:** Node.js 20
- **API:** Next.js API Routes (REST)
- **Database:** PostgreSQL 16 with Prisma ORM
- **Cache:** Redis 7
- **Auth:** JWT / NextAuth
- **Code Execution:** Judge0 API
- **Real-time:** Socket.io + Redis Pub/Sub

### Infrastructure
- **Containerization:** Docker & Docker Compose
- **Reverse Proxy:** Nginx
- **CI/CD:** (configurable)

## 📚 API Documentation

All API endpoints are prefixed with `/api/`.

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Challenges

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/challenges` | List challenges (filtered, paginated) |
| POST | `/api/challenges` | Create challenge (admin) |
| GET | `/api/challenges/[id]` | Get challenge details |
| PUT | `/api/challenges/[id]` | Update challenge (admin) |
| DELETE | `/api/challenges/[id]` | Delete challenge (admin) |

### Submissions

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/submissions` | Submit code for evaluation |
| GET | `/api/submissions` | List user submissions |

### Contests

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contests` | List contests |
| POST | `/api/contests` | Create contest (admin) |
| POST | `/api/contests/[id]/register` | Register for contest |
| GET | `/api/contests/[id]/leaderboard` | Get contest leaderboard |

### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Platform analytics |
| GET | `/api/admin/users` | List all users |
| PATCH | `/api/admin/users` | Update user status/role |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ for the developer community.
