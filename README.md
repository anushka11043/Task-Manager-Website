# Task Manager

A full-stack MERN application for assigning tasks, tracking progress, and managing team workloads. Admins can create and assign tasks, while team members can update their checklists and track deadlines.

## Features

- **Admin dashboard** — Create and assign tasks, view team members, and download Excel reports.
- **User dashboard** — View assigned tasks and filter them by Pending, In Progress, or Completed.
- **Task details** — Set priorities and due dates, add attachment links, and track checklist completion.
- **Analytics** — View task distribution, priority levels, and recent tasks.
- **Authentication** — JWT-based login with separate admin and user access.

## Tech Stack

- **Frontend** — React, Vite, Tailwind CSS, and Recharts
- **Backend** — Node.js and Express
- **Database** — MongoDB

## Run Locally

1. Clone the repository.

   ```bash
   git clone https://github.com/anushka11043/Task-Manager-Website.git
   cd Task-Manager-Website
   ```

2. Create a `backend/.env` file with the MongoDB connection string, JWT secret, and any other environment variables required by the backend. Keep this file local.

3. Start the backend.

   ```bash
   cd backend
   npm ci
   npm start
   ```

4. Open another terminal at the project root and start the frontend.

   ```bash
   cd frontend
   npm ci
   npm run dev
   ```

5. Open the local URL shown by Vite. If your backend uses a different port, update the API base URL in `frontend/src/utils/axiosInstance.js`.
