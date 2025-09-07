import jwt from "jsonwebtoken";

/**
 * Middleware to verify JWT tokens.
 * Expects header: Authorization: Bearer <token>
 */
export function auth(req, res, next) {
  const hdr = req.headers.authorization || "";
  const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;

  if (!token) {
    return res.status(401).json({ success: false, error: "No token provided" });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = payload; // attach payload (id, name, mobile, etc.)
    next();
  } catch (err) {
    console.error("JWT error:", err.message);
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ success: false, error: "Token expired" });
    }
    return res.status(401).json({ success: false, error: "Invalid token" });
  }
}
