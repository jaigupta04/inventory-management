import { productService } from "../services/productService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const productController = {
  getAllProducts: async (_req, res) => {
    const products = await productService.getAllProducts();

    sendSuccess(res, {
      message: "Products fetched successfully.",
      data: products,
    });
  },

  getProductById: async (req, res) => {
    const product = await productService.getProductById(req.params.id);

    sendSuccess(res, {
      message: "Product fetched successfully.",
      data: product,
    });
  },

  createProduct: async (req, res) => {
    const product = await productService.createProduct(req.body);

    sendSuccess(res, {
      statusCode: 201,
      message: "Product created successfully.",
      data: product,
    });
  },

  updateStock: async (req, res) => {
    const product = await productService.updateStock({
      productId: req.params.id,
      ...req.body,
    });

    sendSuccess(res, {
      message: "Stock updated successfully.",
      data: product,
    });
  },

  getLowStockProducts: async (_req, res) => {
    const products = await productService.getLowStockProducts();

    sendSuccess(res, {
      message: "Low stock products fetched successfully.",
      data: products,
    });
  },

  getTransactionHistory: async (req, res) => {
    const transactions = await productService.getTransactionHistory(req.params.id);

    sendSuccess(res, {
      message: "Transaction history fetched successfully.",
      data: transactions,
    });
  },
};
