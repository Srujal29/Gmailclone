const jwt = require('jsonwebtoken');

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("isAuthenticated - JWT Token from cookie:", token);
    console.log("isAuthenticated - SECRET_KEY from environment:", process.env.SECRET_KEY);

    if (!token) {
      return res.status(401).json({ msg: "NO TOKEN WAS SENT! Please log in." });
    }

    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    console.log("isAuthenticated - Decoded payload:", decoded);

    if (!decoded || !decoded.userId) {
      return res.status(401).json({ msg: "Invalid token: Payload missing userId." });
    }

    // Attach userId correctly
    req.userId = decoded.userId;
    console.log("isAuthenticated - User ID attached to request:", req.userId);  // Fix here

    next();
  } catch (err) {
    console.error("isAuthenticated - JWT verification error:", err.message);
    return res.status(401).json({ msg: `Invalid or expired token: ${err.message}` });
  }
};

module.exports = isAuthenticated;
