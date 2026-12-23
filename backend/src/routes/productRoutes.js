import express from "express";
import {
  addToCategoryCollection,
  getAllProducts,
  removeFromCart,
  updateCartQuantity,
} from "../controllers/productController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

// Legacy cart endpoints (kept compatible with existing frontend calls)
router.post("/add-to-cart", optionalAuth, addToCategoryCollection);
router.get("/get-cart-item", optionalAuth, getAllProducts);
router.delete("/remove-from-cart/:id", optionalAuth, removeFromCart);
router.put("/update-quantity/:id", optionalAuth, updateCartQuantity);

export default router;
