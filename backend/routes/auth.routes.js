 import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import protect from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  const { username, fullName, email, password } = req.body ?? {};

  if (typeof password !== "string" || password.length < 6) {
    return res.status(400).json({ error: "Password needs at least 6 characters" });
  }

  try {
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, fullName, email, password: hashed });
    res.status(201).json({ id: user._id, username: user.username });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "Username or email already taken" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() }); // find the user
    const isMatch = user && (await bcrypt.compare(password, user.password)); // check password
    if (!isMatch) {
      return res.status(401).json({ error: "Wrong email or password" });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    }); // create the entry pass
    res.json({ token, username: user.username });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/me", protect, (req, res) => {
  res.json({ id: req.user._id, username: req.user.username, email: req.user.email });
});


export default router;