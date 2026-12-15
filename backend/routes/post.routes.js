import express from "express";
import Post from "../models/post.model.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

// create a post (must be logged in)
router.post("/", protect, async (req, res) => {
  const { text } = req.body ?? {};

  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({ error: "Post text is required" });
  }

  try {
    const post = await Post.create({ author: req.user._id, text });
    res.status(201).json(post);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: "Post must be 280 characters or fewer" });
    }
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// read the feed (newest first)
router.get("/", protect, async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("author", "username fullName");
    res.json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;