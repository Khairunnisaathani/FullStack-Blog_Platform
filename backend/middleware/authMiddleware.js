import jwt from "jsonwebtoken";
import User from "../models/User.js";

const authenticateToken = async (req, res, next) => {
try {
const authHeader = req.headers.authorization;

const token =
  authHeader && authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;

if (!token) {
  return res.status(401).json({
    message: "Access denied. Token required.",
  });
}

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);

// Fetch actual user and role from database
const user = await User.findById(decoded.userId).select(
  "-password"
);

if (!user) {
  return res.status(401).json({
    message: "User not found.",
  });
}

req.user = {
  userId: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
};

next();

} catch (error) {
return res.status(403).json({
message: "Invalid or expired token.",
});
}
};

export default authenticateToken;