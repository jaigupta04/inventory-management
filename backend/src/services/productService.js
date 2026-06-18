import { Prisma } from "@prisma/client";

import { TRANSACTION_TYPES } from "../config/constants.js";
import { prisma } from "../config/prisma.js";
import { productRepository } from "../repositories/productRepository.js";
import { transactionRepository } from "../repositories/transactionRepository.js";
import { ApiError } from "../utils/ApiError.js";

const ensureProductExists = async (id) => {
  const product = await productRepository.findById(id);

  if (!product) {
    throw new ApiError(404, "Product not found.");
  }

  return product;
};

export const productService = {
  getAllProducts: () => productRepository.findAll(),

  getProductById: async (id) => ensureProductExists(id),

  getLowStockProducts: () => productRepository.findLowStock(),

  getTransactionHistory: async (productId) => {
    await ensureProductExists(productId);
    return transactionRepository.findByProductId(productId);
  },

  createProduct: async (payload) => {
    const existingProduct = await productRepository.findBySku(payload.sku);

    if (existingProduct) {
      throw new ApiError(409, "SKU already exists.");
    }

    try {
      return await prisma.$transaction(async (transactionClient) => {
        const product = await transactionClient.product.create({
          data: payload,
        });

        if (payload.stock > 0) {
          await transactionClient.inventoryTransaction.create({
            data: {
              productId: product.id,
              changeAmount: payload.stock,
              type: TRANSACTION_TYPES.INCREASE,
              previousStock: 0,
              newStock: payload.stock,
            },
          });
        }

        return product;
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ApiError(409, "SKU already exists.");
      }

      throw error;
    }
  },

  updateStock: async ({ productId, type, changeAmount }) => {
    const product = await ensureProductExists(productId);

    const previousStock = product.stock;
    const newStock =
      type === TRANSACTION_TYPES.INCREASE
        ? previousStock + changeAmount
        : previousStock - changeAmount;

    if (newStock < 0) {
      throw new ApiError(400, "Stock update cannot result in negative inventory.");
    }

    return prisma.$transaction(async (transactionClient) => {
      const updatedProduct = await transactionClient.product.update({
        where: {
          id: productId,
        },
        data: {
          stock: newStock,
        },
      });

      await transactionClient.inventoryTransaction.create({
        data: {
          productId,
          changeAmount,
          type,
          previousStock,
          newStock,
        },
      });

      return updatedProduct;
    });
  },
};
