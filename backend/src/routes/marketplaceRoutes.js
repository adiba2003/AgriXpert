import express from "express";
import {
  listProducts,
  getMyProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/mine", protect, requireRole("farmer"), getMyProducts);
router.get("/:id", getProductById);
router.post("/", protect, requireRole("farmer"), createProduct);
router.put("/:id", protect, requireRole("farmer"), updateProduct);
router.delete("/:id", protect, requireRole("farmer"), deleteProduct);

export default router;
