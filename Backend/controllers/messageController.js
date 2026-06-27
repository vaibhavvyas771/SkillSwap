const Message = require("../models/Message");

// GET /api/messages/:roomId
const getMessages = async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId })
      .populate("sender", "name avatar")
      .sort({ createdAt: 1 })
      .lean();
    res.status(200).json({ messages });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMessages };
