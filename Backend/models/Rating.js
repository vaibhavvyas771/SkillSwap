const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    ratedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ratedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    score: { type: Number, required: true, min: 1, max: 5 },
    feedback: { type: String, default: "", maxlength: 500 },
  },
  { timestamps: true }
);

// One rating per pair
ratingSchema.index({ ratedBy: 1, ratedTo: 1 }, { unique: true });

module.exports = mongoose.model("Rating", ratingSchema);
