import jwt from "jsonwebtoken";
import Farmer from "../models/Farmer.js";
import Buyer from "../models/Buyer.js";

export const getJwtSecret = () => {
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  if (!globalThis.__agrixpertWarnedJwt) {
    globalThis.__agrixpertWarnedJwt = true;
    console.warn(
      "⚠️ JWT_SECRET is not set in backend/.env — using a temporary dev secret. Set JWT_SECRET before deploying."
    );
  }
  return "agrixpert-dev-secret-change-in-production";
};

export const signToken = (user) =>
  jwt.sign(
    {
      id: user._id.toString(),
      role: user.role,
      name: user.name,
      email: user.email,
    },
    getJwtSecret(),
    { expiresIn: "7d" }
  );

const extractUser = async (token) => {
  const decoded = jwt.verify(token, getJwtSecret());
  const Model = decoded.role === "farmer" ? Farmer : Buyer;
  const user = await Model.findById(decoded.id).select("-password");
  if (!user) return null;
  return {
    id: user._id.toString(),
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone || "",
    location: user.location || "",
    farmName: user.farmName || "",
  };
};

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    const user = await extractUser(token);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User account not found or token expired.",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token.",
    });
  }
};

export const optionalAuth = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    if (authHeader.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      if (token) {
        req.user = await extractUser(token);
      }
    }
  } catch {
    req.user = null;
  }
  next();
};

export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: `Access denied. Required role: ${roles.join(" or ")}.`,
    });
  }
  next();
};
