# SkillSwap

A peer-to-peer skill exchange platform built with the MERN stack.

## Features
- Google OAuth 2.0 login
- Browse users by skill
- Send and accept connection requests
- Real-time chat with Socket.io
- Profile with avatar upload (Cloudinary)
- Peer rating and feedback system
- Email notifications (Nodemailer)
- Docker support

## Tech Stack
**Frontend:** React.js, Vite, React Router, Context API, Axios, Socket.io-client, React-Bootstrap, React-Toastify

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, Socket.io, JWT, Passport.js, Cloudinary, Nodemailer

**DevOps:** Docker, Docker Compose, Nginx

## Local Setup

### Backend
```bash
cd Backend
npm install
# Create .env (see .env.example)
npm run dev
```

### Frontend
```bash
cd Frontend
npm install
# Create .env (see .env.example)
npm run dev
```

### Docker
```bash
# Fill in docker-compose.yml with your credentials
docker-compose up --build
```

## Environment Variables

### Backend .env
```
PORT=8000
CORS_ORIGIN=*
MONGODB_URI=mongodb+srv://...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_CALLBACK_URL=http://localhost:8000/auth/google/callback
JWT_SECRET=...
EMAIL_ID=...
APP_PASSWORD=...
FRONTEND_URL=http://localhost:5173
```

### Frontend .env
```
VITE_LOCALHOST=http://localhost:8000
VITE_SERVER_URL=
```
