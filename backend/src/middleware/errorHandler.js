import { ZodError } from "zod";

import { sendError } from "../utils/apiResponse.js";

export const errorHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return sendError(res, {
      statusCode: 400,
      message: "Validation failed.",
      errors: error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  return sendError(res, {
    statusCode: error.statusCode || 500,
    message: error.message || "Something went wrong.",
    errors: error.errors || [],
  });
};
