import { prisma } from "../config/prisma.js";

export const productRepository = {
  create: (data) =>
    prisma.product.create({
      data,
    }),

  findById: (id) =>
    prisma.product.findUnique({
      where: { id },
    }),

  findBySku: (sku) =>
    prisma.product.findUnique({
      where: { sku },
    }),

  findAll: () =>
    prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    }),

  findLowStock: () => prisma.$queryRaw`
    SELECT *
    FROM "products"
    WHERE "stock" <= "lowStockThreshold"
    ORDER BY "stock" ASC, "updatedAt" DESC;
  `,

  updateStock: (id, stock) =>
    prisma.product.update({
      where: { id },
      data: { stock },
    }),

  getDashboardMetrics: async () => {
    const [totals, categoryAggregation, totalInventoryValue, rawMetrics] = await Promise.all([
      prisma.product.count(),
      prisma.product.groupBy({
        by: ["category"],
      }),
      prisma.product.aggregate({
        _sum: {
          stock: true,
        },
      }),
      prisma.$queryRaw`
        SELECT
          COUNT(*) FILTER (WHERE "stock" <= "lowStockThreshold")::int AS "lowStockAlerts",
          COALESCE(SUM("stock" * "unitPrice"), 0) AS "totalValue"
        FROM "products";
      `,
    ]);

    return {
      totalItems: totals,
      lowStockAlerts: Number(rawMetrics[0]?.lowStockAlerts || 0),
      categories: categoryAggregation.length,
      totalUnits: totalInventoryValue._sum.stock || 0,
      totalValue: Number(rawMetrics[0]?.totalValue || 0),
    };
  },
};
