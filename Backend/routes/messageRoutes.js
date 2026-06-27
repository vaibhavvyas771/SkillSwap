// routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const { getMessages } = require("../controllers/messageController");
const { verifyJWT } = require("../middleware/authMiddleware");

router.get("/:roomId", verifyJWT, getMessages);

module.exports = router;
