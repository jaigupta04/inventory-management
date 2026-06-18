import { sendError } from "../utils/apiResponse.js";

export const notFoundHandler = (req, res) => {
  sendError(res, {
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};
