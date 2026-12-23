import express from "express";
import {
  addToCategoryCollection,
  getAllProducts,
  removeFromCart,
  updateCartQuantity,
  clearCart,
} from "../controllers/productController.js";
import { optionalAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", optionalAuth, getAllProducts);
router.post("/", optionalAuth, addToCategoryCollection);
router.put("/:id", optionalAuth, updateCartQuantity);
router.delete("/:id", optionalAuth, removeFromCart);
router.delete("/", optionalAuth, clearCart);

export default router;
