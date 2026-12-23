import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { userDB } from "../config/db.js";

const farmerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },
    password: { type: String, required: true, minlength: 6 },
    role: { type: String, default: "farmer", enum: ["farmer"] },
    phone: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    farmName: { type: String, default: "", trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.password;
        return ret;
      },
    },
  }
);

farmerSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

export default userDB.model("Farmer", farmerSchema);
