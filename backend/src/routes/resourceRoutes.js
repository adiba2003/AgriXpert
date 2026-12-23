import express from "express";
import {
  getSoilGuides,
  getLearningContent,
  getMarketPrices,
  getTasks,
  createTask,
  toggleTask,
  deleteTask,
} from "../controllers/resourceController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/soil", getSoilGuides);
router.get("/learn", getLearningContent);
router.get("/market-prices", getMarketPrices);

router.get("/tasks", optionalAuth, getTasks);
router.post("/tasks", optionalAuth, createTask);
router.patch("/tasks/:id/toggle", optionalAuth, toggleTask);
router.delete("/tasks/:id", optionalAuth, deleteTask);

export default router;
