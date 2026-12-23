import mongoose from "mongoose";
import { orders_db } from "../config/db.js";

const farmingTaskSchema = new mongoose.Schema(
  {
    userId: { type: String, default: "default", index: true },
    title: { type: String, required: true, trim: true },
    detail: { type: String, default: "", trim: true },
    dateLabel: { type: String, default: "আজ" },
    priority: { type: String, enum: ["normal", "urgent"], default: "normal" },
    completed: { type: Boolean, default: false },
    iconKey: { type: String, default: "leaf" },
  },
  { timestamps: true }
);

const FarmingTask =
  orders_db.models.FarmingTask ||
  orders_db.model("FarmingTask", farmingTaskSchema, "farming_tasks");

export default FarmingTask;
