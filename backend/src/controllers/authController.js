import { authService } from "../services/authService.js";
import { sendSuccess } from "../utils/apiResponse.js";

export const authController = {
  login: (req, res) => {
    const result = authService.login(req.body);

    sendSuccess(res, {
      statusCode: 200,
      message: "Login successful.",
      data: result,
    });
  },
};
