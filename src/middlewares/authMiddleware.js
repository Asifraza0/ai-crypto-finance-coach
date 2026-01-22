const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    let token;

    // ✅ Token header se nikalo
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // ❌ Agar token nahi mila
    if (!token) {
      return res.status(401).json({ message: "Not authorized, token missing" });
    }

    // ✅ Token verify
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ Token se user nikalo (password ke bina)
    req.user = await User.findById(decoded.userId).select("-password");

    // ✅ Next middleware / controller
    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized, invalid token" });
  }
};

module.exports = protect;
