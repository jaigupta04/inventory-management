import { Router } from "express";

import { USER_ROLES } from "../config/constants.js";
import { productController } from "../controllers/productController.js";
import { authorize } from "../middleware/authorizeMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { idParamSchema } from "../validations/commonValidation.js";
import { createProductSchema, updateStockSchema } from "../validations/productValidation.js";

const productRouter = Router();

productRouter.get("/", productController.getAllProducts);
productRouter.get("/low-stock", productController.getLowStockProducts);
productRouter.get("/:id", validateRequest(idParamSchema), productController.getProductById);
productRouter.get("/:id/history", validateRequest(idParamSchema), productController.getTransactionHistory);
productRouter.post(
  "/",
  authorize(USER_ROLES.ADMIN),
  validateRequest(createProductSchema),
  productController.createProduct,
);
productRouter.patch(
  "/:id/stock",
  authorize(USER_ROLES.ADMIN),
  validateRequest(updateStockSchema),
  productController.updateStock,
);

export default productRouter;
