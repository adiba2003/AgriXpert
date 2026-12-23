import mongoose from "mongoose";
import { products_db } from "../config/db.js";

export const productSchema = new mongoose.Schema(
  {
    productId: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    farmer: { type: String, required: true, trim: true },
    farmerId: { type: String, default: "seed" },
    price: { type: Number, required: true, min: 0 },
    location: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    harvestedDays: { type: Number, default: 1, min: 0 },
    available: { type: Number, required: true, min: 0 },
    quantity: { type: Number, default: 1, min: 1 },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    ordersCount: { type: Number, default: 0, min: 0 },
    status: { type: String, enum: ["active", "paused"], default: "active" },
    imageName: { type: String, default: "rice.png" },
  },
  { timestamps: true }
);

const Product =
  products_db.models.MarketplaceProduct ||
  products_db.model("MarketplaceProduct", productSchema, "marketplace_products");

export default Product;
