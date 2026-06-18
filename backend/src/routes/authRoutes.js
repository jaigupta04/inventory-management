import { Router } from "express";

import { authController } from "../controllers/authController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { loginSchema } from "../validations/authValidation.js";

const authRouter = Router();

authRouter.post("/login", validateRequest(loginSchema), authController.login);

export default authRouter;
