const User = require("../models/User");
const { upload, uploadToCloudinary } = require("../utils/cloudinary");

// GET /api/users — all users except self
const getAllUsers = async (req, res) => {
  try {
    const { skill, search } = req.query;
    let filter = { _id: { $ne: req.user.userId } };
    if (skill) filter.skills = { $regex: skill, $options: "i" };
    if (search) filter.name = { $regex: search, $options: "i" };

    const users = await User.find(filter)
      .select("name avatar skills wantsToLearn bio averageRating totalRatings")
      .lean();
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users/profile — own profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .populate("connections", "name avatar email skills averageRating")
      .populate("pendingRequestsReceived", "name avatar email skills")
      .populate("pendingRequestsSent", "name avatar email skills");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/users/:id — another user's profile
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("name avatar skills wantsToLearn bio averageRating totalRatings createdAt");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/users/profile — update own profile
const updateProfile = async (req, res) => {
  try {
    const { name, bio, skills, wantsToLearn } = req.body;
    const skillsArr = typeof skills === "string"
      ? skills.split(",").map((s) => s.trim()).filter(Boolean)
      : skills || [];
    const wantsArr = typeof wantsToLearn === "string"
      ? wantsToLearn.split(",").map((s) => s.trim()).filter(Boolean)
      : wantsToLearn || [];

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, bio, skills: skillsArr, wantsToLearn: wantsArr },
      { new: true, runValidators: true }
    );
    res.status(200).json({ message: "Profile updated", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/users/avatar — upload profile picture


// POST /api/users/avatar
const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const result = await uploadToCloudinary(req.file.buffer);

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { avatar: result.secure_url },
      { new: true }
    );

    res.status(200).json({ message: "Avatar updated", avatar: result.secure_url, user });
  } catch (err) {
    console.error("Avatar upload error:", err.message);
    res.status(500).json({ message: err.message });
  }
};
module.exports = { getAllUsers, getProfile, getUserById, updateProfile, uploadAvatar };
