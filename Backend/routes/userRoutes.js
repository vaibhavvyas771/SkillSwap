const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  getProfile,
  getUserById,
  updateProfile,
  uploadAvatar,
} = require("../controllers/userController");
const { verifyJWT } = require("../middleware/authMiddleware");
const { upload } = require("../utils/cloudinary");

router.get("/", verifyJWT, getAllUsers);
router.get("/profile", verifyJWT, getProfile);          // ← must be BEFORE /:id
router.put("/profile", verifyJWT, updateProfile);       // ← must be BEFORE /:id
router.post("/avatar", verifyJWT, upload.single("avatar"), uploadAvatar);  // ← must be BEFORE /:id
router.get("/:id", verifyJWT, getUserById);             // ← always LAST

module.exports = router;