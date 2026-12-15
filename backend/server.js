import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.routes.js";



const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Listening on port ${PORT}`));
} catch (error) {
  console.error("Database connection failed:", error.message);
  process.exit(1);
}