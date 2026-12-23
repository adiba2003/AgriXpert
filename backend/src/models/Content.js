import mongoose from "mongoose";
import { products_db } from "../config/db.js";

const soilGuideSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    color: { type: String, default: "#8FBC8F" },
    bestCrops: [String],
    phRange: { type: String, default: "6.0 - 7.0" },
    tips: { type: String, default: "" },
  },
  { timestamps: true }
);

const learningContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    type: { type: String, enum: ["article", "video"], required: true, index: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    category: { type: String, default: "সাধারণ" },
    readTimeOrDuration: { type: String, default: "5 মিনিট" },
    content: { type: String, default: "" },
    url: { type: String, default: "" },
  },
  { timestamps: true }
);

const marketPriceSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    cropName: { type: String, required: true },
    category: { type: String, default: "সবজি" },
    location: { type: String, required: true },
    unit: { type: String, default: "কেজি" },
    minPrice: { type: Number, required: true },
    maxPrice: { type: Number, required: true },
    avgPrice: { type: Number, required: true },
    trend: { type: String, enum: ["up", "down", "stable"], default: "stable" },
    forecastNote: { type: String, default: "" },
  },
  { timestamps: true }
);

export const SoilGuide =
  products_db.models.SoilGuide ||
  products_db.model("SoilGuide", soilGuideSchema, "soil_guides");

export const LearningContent =
  products_db.models.LearningContent ||
  products_db.model("LearningContent", learningContentSchema, "learning_content");

export const MarketPrice =
  products_db.models.MarketPrice ||
  products_db.model("MarketPrice", marketPriceSchema, "market_prices");
