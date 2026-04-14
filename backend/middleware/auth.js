const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  let token;

  // ✅ Extract token from Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // ❌ No token provided
  if (!token) {
    return res.status(401).json({ message: "No token, not authorized" });
  }

  try {
    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Fetch user from database
    const user = await User.findById(decoded.id).select("-password");

    // ❌ User not found or deleted
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // ✅ Attach user to request object
    req.userId = user;

    next();
  } catch (error) {
    console.error("JWT Error:", error.message);
    return res.status(401).json({
      message: "Token failed",
      error: error.message,
    });
  }
};