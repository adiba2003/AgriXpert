import mongoose from "mongoose";
import { orders_db } from "../config/db.js";

const orderItemSchema = new mongoose.Schema(
  {
    productId: Number,
    name: String,
    price: Number,
    quantity: { type: Number, default: 1 },
    category: { type: String, default: "General" },
    farmer: { type: String, default: "" },
    farmerId: { type: String, default: "seed" },
    location: { type: String, default: "" },
    imageName: { type: String, default: "rice.png" },
  },
  { _id: false }
);

export const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    displayOrderId: { type: String, required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true, min: 0 },
    buyerId: { type: String, default: "guest", index: true },
    buyerName: { type: String, default: "Guest Buyer" },
    farmerId: { type: String, default: "seed", index: true },
    deliveryLocation: { type: String, default: "ঢাকা" },
    status: {
      type: String,
      enum: ["pending", "processing", "declined", "cancelled", "completed"],
      default: "pending",
      index: true,
    },
  },
  { timestamps: true }
);

export const AppOrder =
  orders_db.models.AppOrder || orders_db.model("AppOrder", orderSchema, "orders");

export default orderSchema;
