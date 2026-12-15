 import express from "express";
import mongoose from "mongoose";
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

// like or unlike a post (toggle)
router.post("/:id/like", protect, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid post id" });
  }

  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const alreadyLiked = post.likes.some((id) => id.equals(req.user._id));
    const update = alreadyLiked
      ? { $pull: { likes: req.user._id } }       // remove my like
      : { $addToSet: { likes: req.user._id } };  // add my like (never twice)

    const updated = await Post.findByIdAndUpdate(post._id, update, { new: true });
    res.json({ liked: !alreadyLiked, likeCount: updated.likes.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// delete my own post
router.delete("/:id", protect, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid post id" });
  }

  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    if (!post.author.equals(req.user._id)) {
      return res.status(403).json({ error: "You can only delete your own posts" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;