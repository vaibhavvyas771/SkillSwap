const Rating = require("../models/Rating");
const User = require("../models/User");

// POST /api/ratings
const submitRating = async (req, res) => {
  try {
    const ratedBy = req.user.userId;
    const { ratedTo, score, feedback } = req.body;

    if (ratedBy === ratedTo) return res.status(400).json({ message: "Cannot rate yourself" });
    if (!score || score < 1 || score > 5) return res.status(400).json({ message: "Score must be 1-5" });

    // Upsert rating (one per pair)
    const existing = await Rating.findOne({ ratedBy, ratedTo });
    if (existing) {
      existing.score = score;
      existing.feedback = feedback || "";
      await existing.save();
    } else {
      await Rating.create({ ratedBy, ratedTo, score, feedback: feedback || "" });
    }

    // Recalculate average
    const ratings = await Rating.find({ ratedTo });
    const avg = ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length;
    await User.findByIdAndUpdate(ratedTo, {
      averageRating: Math.round(avg * 10) / 10,
      totalRatings: ratings.length,
    });

    res.status(200).json({ message: "Rating submitted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ratings/:userId
const getRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ ratedTo: req.params.userId })
      .populate("ratedBy", "name avatar")
      .sort({ createdAt: -1 })
      .lean();
    res.status(200).json({ ratings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/ratings/my/:userId — did I rate this person?
const getMyRating = async (req, res) => {
  try {
    const rating = await Rating.findOne({
      ratedBy: req.user.userId,
      ratedTo: req.params.userId,
    });
    res.status(200).json({ rating });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { submitRating, getRatings, getMyRating };
