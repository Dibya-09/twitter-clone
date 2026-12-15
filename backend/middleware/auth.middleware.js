import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export default async function protect(req, res, next) {
  // the token arrives in a header: "Authorization: Bearer <token>"
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Not logged in" });
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // checks the signature
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({ error: "User no longer exists" });
    }
    req.user = user; // later code can see who is asking
    next(); // let the request continue
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}