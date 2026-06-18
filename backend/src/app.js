import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./config/env.js";
import { authenticate } from "./middleware/authMiddleware.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundMiddleware.js";
import authRouter from "./routes/authRoutes.js";
import dashboardRouter from "./routes/dashboardRoutes.js";
import productRouter from "./routes/productRoutes.js";
import { asyncHandler } from "./utils/asyncHandler.js";
import { sendSuccess } from "./utils/apiResponse.js";

const app = express();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get(
  "/api/health",
  asyncHandler(async (_req, res) => {
    sendSuccess(res, {
      message: "Inventory API is healthy.",
      data: {
        timestamp: new Date().toISOString(),
      },
    });
  }),
);

app.use("/api/auth", authRouter);
app.use("/api/dashboard", authenticate, dashboardRouter);
app.use("/api/products", authenticate, productRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
