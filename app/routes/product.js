import express from "express";
const router = express.Router();
import * as productController from "../controllers/product.js";
import auth from "../middlewares/auth.js";
import checkProductAccess from "../middlewares/checkProductAccess.js";
import { validateProductCreate, validateProductUpdate } from "../middlewares/validateProduct.js";

router.get("/", auth, productController.readAll);
router.get("/:id", auth, checkProductAccess, productController.readOne);
router.post("/", auth, validateProductCreate, productController.create);
router.put("/:id", auth, checkProductAccess, validateProductUpdate, productController.update);
router.delete("/:id", auth, checkProductAccess, productController.remove);

export default router;
