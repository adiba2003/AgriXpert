import mongoose from "mongoose";
import { products_db } from "../config/db.js";

const cartItemSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    productId: { type: Number, required: true },
    name: { type: String, required: true },
    farmer: { type: String, default: "" },
    farmerId: { type: String, default: "seed" },
    price: { type: Number, required: true, min: 0 },
    location: { type: String, default: "" },
    category: { type: String, default: "General" },
    harvestedDays: { type: Number, default: 1 },
    available: { type: Number, default: 100 },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    imageName: { type: String, default: "rice.png" },
  },
  { timestamps: true }
);

cartItemSchema.index({ userId: 1, productId: 1 }, { unique: true });

const CartItem =
  products_db.models.CartItem ||
  products_db.model("CartItem", cartItemSchema, "cart_items");

export default CartItem;
