const express = require("express");
const router = express.Router();
const Feedback = require("../models/Feedback");

// POST: Save feedback
router.post("/", async (req, res) => {
  try {
    const { name, rating, feedback } = req.body;

    if (!rating || !feedback) {
      return res.status(400).json({ message: "Rating and feedback required" });
    }

    const newFeedback = new Feedback({
      name,
      rating,
      feedback
    });

    await newFeedback.save();
    res.status(201).json({ message: "Thank you for your feedback!" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
