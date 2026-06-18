import { dashboardService } from "../services/dashboardService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const dashboardController = {
  getSummary: async (_req, res) => {
    const summary = await dashboardService.getSummary();

    sendSuccess(res, {
      message: "Dashboard summary fetched successfully.",
      data: summary,
    });
  },
};
