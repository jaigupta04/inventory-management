import { Router } from "express";

import authRouter from "./authRoutes.js";
import dashboardRouter from "./dashboardRoutes.js";
import productRouter from "./productRoutes.js";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/dashboard", dashboardRouter);
apiRouter.use("/products", productRouter);

export default apiRouter;
