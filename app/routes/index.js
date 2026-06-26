import express from "express";
const router = express.Router();
import userRoutes from "./user.js";
import productRoutes from "./product.js";

router.use("/auth", userRoutes);
router.use("/products", productRoutes);

export default router;
