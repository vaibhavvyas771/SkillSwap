# 🔄 SkillSwap

<div align="center">

![SkillSwap Banner](https://img.shields.io/badge/SkillSwap-Peer%20to%20Peer%20Learning-1B3A5C?style=for-the-badge&logo=react&logoColor=white)

**A peer-to-peer skill exchange platform. Teach what you know. Learn what you don't.**

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Click%20Here-0F6E56?style=for-the-badge)](https://skillswap-frontend-oh6m.onrender.com)

![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat-square&logo=socketdotio&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white)

</div>

---

## 📌 About

SkillSwap is a full-stack MERN application that connects people who want to exchange skills peer-to-peer. Instead of money, users trade knowledge — *"I'll teach you React if you help me with DSA."*

Users can browse others by skill, send connection requests, chat in real time, upload profile pictures, and rate each other after sessions.

---

## ✨ Features

- 🔐 **Google OAuth 2.0** — Secure login, no passwords stored
- 👥 **User Discovery** — Browse and search users by name or skill
- 🤝 **Connection System** — Send, accept, and reject connection requests
- 💬 **Real-Time Chat** — Instant messaging with Socket.io WebSockets
- 🖼️ **Profile Management** — Edit bio, skills, upload avatar via Cloudinary
- ⭐ **Rating System** — Rate peers after skill exchange sessions
- 📧 **Email Notifications** — Get notified on connection requests via Gmail
- 🐳 **Docker Support** — Fully containerized with Docker Compose
- 📱 **Responsive UI** — Works on mobile and desktop

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js 18 | UI library, component-based architecture |
| Vite | Build tool, fast HMR |
| React Router v6 | Client-side routing |
| Context API | Global state management |
| Axios | HTTP client with JWT interceptors |
| Socket.io-client | Real-time WebSocket communication |
| React Bootstrap | Responsive UI components |
| React Toastify | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web framework, REST API |
| MongoDB Atlas | NoSQL cloud database |
| Mongoose | ODM, schema validation |
| Socket.io | WebSocket server, real-time chat |
| JWT | Stateless authentication tokens |
| Passport.js | Google OAuth 2.0 strategy |
| Cloudinary | Cloud image storage and CDN |
| Nodemailer | Email notifications via Gmail |
| Multer | File upload middleware |

### DevOps
| Technology | Purpose |
|---|---|
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |
| Nginx | Static file serving, SPA routing |
| Render | Cloud deployment |

---

## 🏗️ Architecture

```
Browser (React + Vite)
    │
    ├── REST API (Axios) ──────────────► Express.js Server (Node.js :8000)
    │                                         │
    └── WebSocket (Socket.io) ◄──────────────┤
                                              ├── Mongoose ──► MongoDB Atlas
                                              ├── Passport ──► Google OAuth
                                              ├── Cloudinary ► Image Storage
                                              └── Nodemailer ► Gmail SMTP
```

---

## 📁 Project Structure

```
SkillSwap/
├── Backend/
│   ├── controllers/        # Business logic
│   │   ├── userController.js
│   │   ├── connectionController.js
│   │   ├── messageController.js
│   │   └── ratingController.js
│   ├── models/             # Mongoose schemas
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Rating.js
│   ├── routes/             # Express routes
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── connectionRoutes.js
│   │   ├── messageRoutes.js
│   │   └── ratingRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT verification
│   ├── utils/
│   │   ├── cloudinary.js       # Image upload
│   │   ├── mailer.js           # Email notifications
│   │   └── passport.js         # Google OAuth strategy
│   └── index.js                # Entry point, Socket.io setup
├── Frontend/
│   └── src/
│       ├── pages/
│       │   ├── Landing.jsx
│       │   ├── Home.jsx
│       │   ├── Profile.jsx
│       │   ├── UserProfile.jsx
│       │   ├── Chat.jsx
│       │   ├── Connections.jsx
│       │   └── AuthCallback.jsx
│       ├── components/
│       │   └── Navbar.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       └── utils/
│           ├── api.js
│           └── socket.js
├── Dockerfile.backend
├── Dockerfile.frontend
├── docker-compose.yml
├── nginx.conf
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+
- Git

### 1. Clone the repository
```bash
git clone https://github.com/vaibhavvyas771/SkillSwap.git
cd SkillSwap
```

### 2. Backend Setup
```bash
cd Backend
npm install
```

Create `Backend/.env`:
```env
PORT=8000
CORS_ORIGIN=*
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:8000/auth/google/callback
JWT_SECRET=your_long_random_secret
EMAIL_ID=your@gmail.com
APP_PASSWORD=your_16_char_app_password
```

```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd Frontend
npm install
```

Create `Frontend/.env`:
```env
VITE_LOCALHOST=http://localhost:8000
VITE_SERVER_URL=http://localhost:8000
```

```bash
npm run dev
```

Open `http://localhost:5173`

### 4. Docker (Optional)
```bash
docker-compose up --build
```
Open `http://localhost`

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| GET | `/auth/google` | Initiate Google OAuth |
| GET | `/auth/google/callback` | OAuth callback, returns JWT |

### Users
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/profile` | Get own profile |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/profile` | Update own profile |
| POST | `/api/users/avatar` | Upload profile picture |

### Connections
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/connections/request` | Send connection request |
| PUT | `/api/connections/accept` | Accept request |
| PUT | `/api/connections/reject` | Reject request |
| DELETE | `/api/connections/:id` | Remove connection |

### Messages
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/messages/:roomId` | Get chat history |

### Ratings
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ratings` | Submit a rating |
| GET | `/api/ratings/:userId` | Get ratings for a user |

---

## 🌊 Key Flows

### Authentication Flow
```
Click Login → Redirect to Google → User approves →
Google sends code → Backend exchanges for profile →
Find/create user in MongoDB → Sign JWT →
Send JWT to frontend → Store in localStorage →
Every API request sends JWT in Authorization header
```

### Real-Time Chat Flow
```
Both users open chat → Connect via WebSocket →
Each emits join_room with sorted room ID →
Load message history from MongoDB →
User sends message → Server saves to DB →
io.to(roomId).emit → Both users receive instantly
```

---

## 🔒 Security

- Passwords never stored — Google OAuth handles authentication
- JWT tokens signed with secret key, expire in 7 days
- All secrets stored in environment variables, never in code
- CORS configured to allow only frontend origin
- File uploads validated for type and size (5MB limit)

---

## 🚀 Deployment

- **Frontend** — [https://skillswap-frontend-oh6m.onrender.com](https://skillswap-frontend-oh6m.onrender.com)
- **Backend** — [https://skillswap-backend-9316.onrender.com](https://skillswap-backend-9316.onrender.com)
- **Database** — MongoDB Atlas (M0 Free Tier)
- **Images** — Cloudinary CDN

---

## 📄 License

MIT License — see [LICENSE](LICENSE) file for details.

---

<div align="center">
Made with ❤️ | MERN Stack | Socket.io | Google OAuth
</div>
