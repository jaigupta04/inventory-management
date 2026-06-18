import { RECENT_ACTIVITY_LIMIT } from "../config/constants.js";
import { productRepository } from "../repositories/productRepository.js";
import { transactionRepository } from "../repositories/transactionRepository.js";

export const dashboardService = {
  getSummary: async () => {
    const [metrics, lowStockItems, recentActivity] = await Promise.all([
      productRepository.getDashboardMetrics(),
      productRepository.findLowStock(),
      transactionRepository.findRecent(RECENT_ACTIVITY_LIMIT),
    ]);

    return {
      ...metrics,
      lowStockItems,
      recentActivity,
    };
  },
};
