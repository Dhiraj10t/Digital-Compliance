const jwt = require("jsonwebtoken");
const Teacher = require("../models/Teacher");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  if (req.user) {
    console.log("yes");

    return next();
  } // Prevent multiple executions
  console.log("pro1");
  let token;
  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    let user =
      (await Teacher.findById(decoded.userId).select("-password")) ||
      (await User.findById(decoded.userId).select("-password"));

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;
    console.log("pro2");

    next();
  } catch (error) {
    console.error("Auth Error:", error);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    console.log(roles);
    // If the user role is not included in the allowed roles
    if (!roles.includes(req.user?.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    console.log("auth");
    next(); // Proceed to the next middleware
  };
};

exports.authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded", decoded);
    let user = "";
    if (decoded.role == "student") {
      user = await User.findById(decoded.userId);
      console.log("user", user);
    } else {
      user = await Teacher.findById(decoded.userId);
      console.log("teacher", user);
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user; // Set req.user
    console.log("pass");
    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(401).json({ message: "Token is not valid" });
  }
};
