 import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

// unknown API addresses get a JSON 404
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

// in production, serve the built React app
if (process.env.NODE_ENV === "production") {
  const dist = path.join(__dirname, "../frontend/dist");
  app.use(express.static(dist));
  // any other address: send index.html, so React Router handles /login etc.
  app.use((req, res) => res.sendFile(path.join(dist, "index.html")));
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exit(1);
}