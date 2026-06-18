import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { hardcodedUsers } from "../config/users.js";
import { ApiError } from "../utils/ApiError.js";

export const authService = {
  login: ({ email, password }) => {
    const user = hardcodedUsers.find(
      (entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password,
    );

    if (!user) {
      throw new ApiError(401, "Invalid email or password.");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
      },
      env.jwtSecret,
      {
        expiresIn: env.jwtExpiresIn,
      },
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  },
};
