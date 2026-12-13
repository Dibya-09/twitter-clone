import express from "express";

const app = express();
const PORT = process.env.PORT|| 8000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running" });
});

app.listen(PORT, () => console.log(`Listening on port ${PORT}`));

