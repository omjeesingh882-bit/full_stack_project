# Digital Asset Protection - Simple Demo

Project: Digital Asset Protection

What this app does
- A minimal full-stack demo that lets you create, view, update, and delete simple "digital asset" records (title, description).
- Purpose: demonstrate a beginner-friendly flow for protecting and tracking digital sports media metadata. This is a toy example — no authentication, no database.

Key features (simple)
- List all assets
- Create a new asset
- View a single asset
- Edit asset
- Delete asset

Tech stack
- Frontend: React (Vite) + Tailwind CSS + Axios
- Backend: Node.js + Express
- Storage: in-memory array (resets when server restarts)

Folder structure
project-root/
├── client/    # React frontend
├── server/    # Express backend
└── README.md

Data storage
- The server uses an in-memory array (in `server/server.js`) to store items. Data will reset when the server restarts.

Setup

Backend:

cd server
npm init -y
npm install express cors nodemon

Frontend:

cd client
npm create vite@latest . -- --template react
npm install
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

Run

Backend:
npm run dev

Frontend:
npm run dev

How to test
- Open the frontend in the browser (Vite will show the local URL).
- Create an item via the Create page.
- View items on Home.
- Edit an item.
- Delete an item.

Future improvements
- Add authentication
- Add a persistent database (MongoDB)
- Add search/filtering
- Improve the UI and real-time features
