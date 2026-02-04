import express from "express";
import {
  register,
  login,
  refreshToken,
} from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/refresh-token", refreshToken);

router.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    status: "success",
    user: {
      id: req.user.id,
      email: req.user.email,
    },
  });
});
export default router;
