import { prisma } from "../config/prisma.js";

export const transactionRepository = {
  create: (data) =>
    prisma.inventoryTransaction.create({
      data,
    }),

  findByProductId: (productId) =>
    prisma.inventoryTransaction.findMany({
      where: { productId },
      include: {
        product: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    }),

  findRecent: (limit) =>
    prisma.inventoryTransaction.findMany({
      include: {
        product: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
    }),
};
