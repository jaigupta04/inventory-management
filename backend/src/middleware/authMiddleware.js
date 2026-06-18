import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

export const authenticate = (req, _res, next) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader?.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authentication token is missing or invalid."));
  }

  const token = authorizationHeader.split(" ")[1];

  try {
    const decodedToken = jwt.verify(token, env.jwtSecret);
    req.user = decodedToken;
    next();
  } catch (_error) {
    next(new ApiError(401, "Authentication token has expired or is invalid."));
  }
};
