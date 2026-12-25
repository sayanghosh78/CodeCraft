import express from "express";
import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema, signupSchema } from "../validators/admin.authValidator.js";
import { getAdmin, login, logout, signup } from "../controllers/admin.auth.controller.js";
import { protect } from "../middlewares/admin.auth.middleware.js";


const router = express.Router();


router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);

router.get("/me", protect, getAdmin);

export default router;