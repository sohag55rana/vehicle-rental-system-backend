import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/", authController.signinUser);

export const authRoutes = router;
