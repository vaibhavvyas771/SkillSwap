const express = require("express");
const router = express.Router();
const { submitRating, getRatings, getMyRating } = require("../controllers/ratingController");
const { verifyJWT } = require("../middleware/authMiddleware");

router.post("/", verifyJWT, submitRating);
router.get("/:userId", verifyJWT, getRatings);
router.get("/my/:userId", verifyJWT, getMyRating);

module.exports = router;
