# LiveKit Voice Agent Console Dashboard

This is a full-stack web application that provides a dashboard-style console panel where users can create and manage LiveKit-based voice agents.

## Tech Stack

- **Frontend:** React, Vite, TailwindCSS, Axios, React Router, React Hot Toast
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, Bcrypt, CORS, Dotenv, LiveKit Server SDK

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/livekit-voice-agent-console-dashboard.git
   ```

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables:**
   - Create a `.env` file in the `backend` directory and add the following:
     ```
     MONGODB_URI=mongodb://localhost:27017/livekit-dashboard
     JWT_SECRET=your_jwt_secret
     LIVEKIT_API_KEY=your_livekit_api_key
     LIVEKIT_API_SECRET=your_livekit_api_secret
     ```
   - Create a `.env` file in the `frontend` directory and add the following:
     ```
     VITE_API_URL=http://localhost:5000/api
     ```

5. **Run the backend server:**
   ```bash
   cd ../backend
   npm run dev
   ```

6. **Run the frontend development server:**
   ```bash
   cd ../frontend
   npm run dev
   ```

## LiveKit Integration

The backend uses the LiveKit Server SDK to generate access tokens for the test agent feature. The `testAgent` controller function in `backend/src/controllers/agent.controller.js` is responsible for generating the token. The frontend will use this token to connect to the LiveKit server.
