const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    avatar: { type: String, default: "" },
    bio: { type: String, default: "", maxlength: 500 },
    skills: [{ type: String, trim: true }],
    wantsToLearn: [{ type: String, trim: true }],
    connections: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    pendingRequestsSent: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    pendingRequestsReceived: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
