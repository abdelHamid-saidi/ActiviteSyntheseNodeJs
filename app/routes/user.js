import express from "express";
const router = express.Router();
import * as userController from "../controllers/user.js";
import { validateSignup, validateLogin } from "../middlewares/validateAuth.js";

router.post("/signup", validateSignup, userController.signup);
router.post("/login", validateLogin, userController.login);

export default router;
