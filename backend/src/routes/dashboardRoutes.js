import { Router } from "express";

import { dashboardController } from "../controllers/dashboardController.js";

const dashboardRouter = Router();

dashboardRouter.get("/summary", dashboardController.getSummary);

export default dashboardRouter;
