const express = require("express");
const router = express.Router();
const { sendRequest, acceptRequest, rejectRequest, removeConnection } = require("../controllers/connectionController");
const { verifyJWT } = require("../middleware/authMiddleware");

router.post("/request", verifyJWT, sendRequest);
router.put("/accept", verifyJWT, acceptRequest);
router.put("/reject", verifyJWT, rejectRequest);
router.delete("/:connectionId", verifyJWT, removeConnection);

module.exports = router;
