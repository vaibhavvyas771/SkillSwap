const User = require("../models/User");
const { sendConnectionRequestEmail, sendConnectionAcceptedEmail } = require("../utils/mailer");

// POST /api/connections/request
const sendRequest = async (req, res) => {
  try {
    const senderId = req.user.userId;
    const { targetId } = req.body;
    if (senderId === targetId) return res.status(400).json({ message: "Cannot connect with yourself" });

    const [sender, target] = await Promise.all([
      User.findById(senderId),
      User.findById(targetId),
    ]);
    if (!sender || !target) return res.status(404).json({ message: "User not found" });

    if (sender.connections.includes(targetId))
      return res.status(409).json({ message: "Already connected" });
    if (sender.pendingRequestsSent.includes(targetId))
      return res.status(409).json({ message: "Request already sent" });

    await User.findByIdAndUpdate(senderId, { $push: { pendingRequestsSent: targetId } });
    await User.findByIdAndUpdate(targetId, { $push: { pendingRequestsReceived: senderId } });

    // Email notification (non-blocking)
    sendConnectionRequestEmail(target.email, target.name, sender.name);

    res.status(200).json({ message: "Connection request sent" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/connections/accept
const acceptRequest = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { senderId } = req.body;

    const [user, sender] = await Promise.all([
      User.findById(userId),
      User.findById(senderId),
    ]);
    if (!user || !sender) return res.status(404).json({ message: "User not found" });

    if (!user.pendingRequestsReceived.includes(senderId))
      return res.status(400).json({ message: "No pending request from this user" });

    // Move from pending to connections on both sides
    await User.findByIdAndUpdate(userId, {
      $pull: { pendingRequestsReceived: senderId },
      $push: { connections: senderId },
    });
    await User.findByIdAndUpdate(senderId, {
      $pull: { pendingRequestsSent: userId },
      $push: { connections: userId },
    });

    sendConnectionAcceptedEmail(sender.email, sender.name, user.name);

    res.status(200).json({ message: "Connection accepted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/connections/reject
const rejectRequest = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { senderId } = req.body;

    await User.findByIdAndUpdate(userId, { $pull: { pendingRequestsReceived: senderId } });
    await User.findByIdAndUpdate(senderId, { $pull: { pendingRequestsSent: userId } });

    res.status(200).json({ message: "Request rejected" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/connections/:connectionId
const removeConnection = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { connectionId } = req.params;

    await User.findByIdAndUpdate(userId, { $pull: { connections: connectionId } });
    await User.findByIdAndUpdate(connectionId, { $pull: { connections: userId } });

    res.status(200).json({ message: "Connection removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { sendRequest, acceptRequest, rejectRequest, removeConnection };
