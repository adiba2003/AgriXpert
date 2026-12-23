import bcrypt from "bcryptjs";
import Farmer from "../models/Farmer.js";
import Buyer from "../models/Buyer.js";
import { signToken } from "../middleware/auth.js";

const getModelByRole = (role) => {
  if (role === "farmer") return Farmer;
  if (role === "buyer") return Buyer;
  return null;
};

const formatUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  phone: user.phone || "",
  location: user.location || "",
  farmName: user.farmName || "",
});

export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, phone, location, farmName } = req.body;

    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Name, email, password, and role are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }

    const Model = getModelByRole(role);
    if (!Model) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Must be 'farmer' or 'buyer'.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const exists = await Model.findOne({ email: normalizedEmail });
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Email already registered in this role.",
      });
    }

    const payload = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
      phone: phone || "",
      location: location || "",
    };
    if (role === "farmer") payload.farmName = farmName || "";

    const user = await Model.create(payload);
    const token = signToken(user);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      userId: user._id.toString(),
      role: user.role,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: "Email, password, and role are required.",
      });
    }

    const Model = getModelByRole(role);
    if (!Model) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Must be 'farmer' or 'buyer'.",
      });
    }

    const user = await Model.findOne({ email: email.trim().toLowerCase() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found in this role.",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password.",
      });
    }

    const token = signToken(user);

    return res.json({
      success: true,
      message: "Login successful",
      token,
      userId: user._id.toString(),
      role: user.role,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

export const updateProfile = async (req, res, next) => {
  try {
    const Model = getModelByRole(req.user.role);
    const { name, phone, location, farmName } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = String(name).trim();
    if (phone !== undefined) updates.phone = String(phone).trim();
    if (location !== undefined) updates.location = String(location).trim();
    if (req.user.role === "farmer" && farmName !== undefined) {
      updates.farmName = String(farmName).trim();
    }

    const updated = await Model.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    return res.json({
      success: true,
      message: "Profile updated successfully",
      user: formatUser(updated),
    });
  } catch (err) {
    next(err);
  }
};
