import express from "express";
import {
  getAllOrders,
  getMyOrders,
  createOrder,
  acceptOrder,
  completeOrder,
  declineOrder,
  cancelOrder,
  getOrdersByStatus,
  getOrderById,
  deleteOrder,
} from "../controllers/orderController.js";
import { protect, optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.post("/", optionalAuth, createOrder);
router.get("/", optionalAuth, getAllOrders);
router.get("/my", protect, getMyOrders);
router.get("/status/:status", optionalAuth, getOrdersByStatus);
router.get("/:orderId", optionalAuth, getOrderById);
router.put("/:orderId/accept", optionalAuth, acceptOrder);
router.put("/:orderId/complete", optionalAuth, completeOrder);
router.put("/:orderId/decline", optionalAuth, declineOrder);
router.put("/:orderId/cancel", optionalAuth, cancelOrder);
router.delete("/:orderId", optionalAuth, deleteOrder);

export default router;
