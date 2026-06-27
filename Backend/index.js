require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const passport = require("passport");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const connectionRoutes = require("./routes/connectionRoutes");
const messageRoutes = require("./routes/messageRoutes");
const ratingRoutes = require("./routes/ratingRoutes");

require("./utils/passport");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CORS_ORIGIN || "*",
    methods: ["GET", "POST"],
  },
});

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// Routes
app.use("/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/connections", connectionRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/ratings", ratingRoutes);

app.get("/", (req, res) => res.json({ message: "SkillSwap API running" }));

// Socket.io
const activeUsers = new Map();

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("user_connected", (userId) => {
    activeUsers.set(userId, socket.id);
    console.log(`User ${userId} mapped to socket ${socket.id}`);
  });

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room ${roomId}`);
  });

  socket.on("send_message", async (data) => {
    const { roomId, message, senderId, receiverId } = data;
    try {
      const Message = require("./models/Message");
      const savedMessage = await Message.create({
        roomId,
        content: message,
        sender: senderId,
        receiver: receiverId,
      });
      const populated = await savedMessage.populate("sender", "name avatar");
      io.to(roomId).emit("receive_message", populated);
    } catch (err) {
      console.error("Message save error:", err);
    }
  });

  socket.on("typing", ({ roomId, userId }) => {
    socket.to(roomId).emit("user_typing", { userId });
  });

  socket.on("stop_typing", ({ roomId }) => {
    socket.to(roomId).emit("user_stop_typing");
  });

  socket.on("disconnect", () => {
    activeUsers.forEach((socketId, userId) => {
      if (socketId === socket.id) activeUsers.delete(userId);
    });
    console.log("Client disconnected:", socket.id);
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({ message: err.message || "Internal Server Error" });
});

// DB + Server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(process.env.PORT || 8000, () => {
      console.log(`Server running on port ${process.env.PORT || 8000}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
