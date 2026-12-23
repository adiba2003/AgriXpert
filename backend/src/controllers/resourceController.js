import { SoilGuide, LearningContent, MarketPrice } from "../models/Content.js";
import FarmingTask from "../models/FarmingTask.js";

export const getSoilGuides = async (_req, res, next) => {
  try {
    const guides = await SoilGuide.find().sort({ createdAt: 1 });
    res.json({ success: true, total: guides.length, data: guides });
  } catch (err) {
    next(err);
  }
};

export const getLearningContent = async (req, res, next) => {
  try {
    const { type } = req.query;
    const filter = {};
    if (type && ["article", "video"].includes(type)) {
      filter.type = type;
    }
    const items = await LearningContent.find(filter).sort({ createdAt: 1 });
    res.json({ success: true, total: items.length, data: items });
  } catch (err) {
    next(err);
  }
};

export const getMarketPrices = async (req, res, next) => {
  try {
    const { crop, location } = req.query;
    const filter = {};
    if (crop && crop.trim()) {
      filter.cropName = new RegExp(crop.trim(), "i");
    }
    if (location && location !== "সব লোকেশন" && location !== "all") {
      filter.location = location;
    }
    const prices = await MarketPrice.find(filter).sort({ cropName: 1 });
    res.json({ success: true, total: prices.length, data: prices });
  } catch (err) {
    next(err);
  }
};

const getTaskUserId = (req) => req.user?.id || req.query?.userId || "default";

export const getTasks = async (req, res, next) => {
  try {
    const userId = getTaskUserId(req);
    const tasks = await FarmingTask.find({
      userId: { $in: [userId, "default"] },
    }).sort({ createdAt: -1 });
    res.json({ success: true, total: tasks.length, data: tasks });
  } catch (err) {
    next(err);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { title, detail, dateLabel, priority, iconKey } = req.body;
    if (!title || !String(title).trim()) {
      return res.status(400).json({ success: false, message: "Task title is required." });
    }
    const task = await FarmingTask.create({
      userId: req.user?.id || req.body.userId || "default",
      title: String(title).trim(),
      detail: String(detail || "").trim(),
      dateLabel: dateLabel || "আজ",
      priority: priority === "urgent" ? "urgent" : "normal",
      iconKey: iconKey || "leaf",
      completed: false,
    });
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

export const toggleTask = async (req, res, next) => {
  try {
    const task = await FarmingTask.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    task.completed = !task.completed;
    await task.save();
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const deleted = await FarmingTask.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Task not found." });
    }
    res.json({ success: true, message: "Task deleted." });
  } catch (err) {
    next(err);
  }
};
