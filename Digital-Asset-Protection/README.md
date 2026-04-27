# Digital Asset Protection

## Overview
Digital Asset Protection is a full-stack application designed to protect the integrity of digital sports media. It allows users to create, view, update, and delete digital assets, ensuring that all media is managed effectively.

## Features
- Create digital assets
- View all digital assets
- View details of a single digital asset
- Update existing digital assets
- Delete digital assets

## Data Storage
The application uses an in-memory array for storage, which means that data will reset whenever the server restarts.

## Tech Stack
- **Frontend**: Next.js, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Initialize a new Node.js project:
   ```bash
   npm init -y
   ```
3. Install required dependencies:
   ```bash
   npm install express cors nodemon
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Create a new Next.js application:
   ```bash
   npm create next-app@latest .
   ```
3. Install Axios and Tailwind CSS:
   ```bash
   npm install axios
   npm install -D tailwindcss postcss autoprefixer
   ```
4. Initialize Tailwind CSS:
   ```bash
   npx tailwindcss init -p
   ```

## Running the Application

### Backend
To start the backend server, run:
```bash
npm run dev
```

### Frontend
To start the frontend application, run:
```bash
npm run dev
```

## How to Test
- Create a new digital asset using the form.
- View all digital assets listed on the main page.
- Click on an asset to view its details.
- Edit an existing asset and save changes.
- Delete an asset from the list.

## Future Improvements
- Implement user authentication for secure access.
- Integrate a database (e.g., MongoDB) for persistent storage.
- Add search and filter functionality for better asset management.
- Enhance the user interface for improved user experience.