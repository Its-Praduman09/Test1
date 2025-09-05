import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Admin full access, User only read
router.post("/", authMiddleware(["admin"]), createProduct);
router.get("/", authMiddleware(["admin", "user"]), getProducts);
router.get("/:id", authMiddleware(["admin", "user"]), getProductById);
router.put("/:id", authMiddleware(["admin"]), updateProduct);
router.delete("/:id", authMiddleware(["admin"]), deleteProduct);

export default router;
