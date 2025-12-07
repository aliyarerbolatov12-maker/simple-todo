Modular web project with a frontend built in React and a backend in Node.js + Express, using PostgreSQL via Prisma ORM.

Project Structure:

- backend/ — Node.js + Express + TypeScript
  - prisma/ — database schema and migrations
  - src/ — modules, controllers, schemas, middleware
- frontend/ — React + modular CSS + Vite

Technologies:

Backend: Node.js, Express, TypeScript, Prisma, PostgreSQL, Zod, Helmet, CORS, rate limiting, Winston
Frontend: React, modular CSS, Vite, ESLint

Running the project:

Backend:
cd backend
npm install
cp .env.example .env # configure DATABASE_URL
npx prisma migrate dev
npm run dev

Frontend:
cd frontend
npm install
npm run dev

API:

- Base path: /api/tasks
- CRUD operations: GET, POST, PATCH, DELETE
- Task ID — UUID
- Data validation via Zod

Logging and Security:

- Error and action logs — Winston
- HTTP request logs — Morgan
- Helmet, CORS, and rate limiting enabled
