import { refreshTokenSecret } from "../config/env.config.js";
import userModel from "../models/user.model.js";
import { registerUser, loginUser } from "../services/auth.service.js";
import { generateAccessToken } from "../utils/token.util.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({ status: "success", user });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { user, accessToken, refreshToken } = await loginUser(req.body);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      status: "success",
      user: {
        id: user._id,
        email: user.email,
      },
      message: "Login successful",
    });
  } catch (err) {
    next(err);
  }
};

export const refreshToken = async (req, res) => {
  try {
    const token = req.cookies?.refreshToken;

    if (!token) {
      return res.status(401).json({
        status: "fail",
        message: "No refresh token provided",
      });
    }

    const decoded = jwt.verify(token, refreshTokenSecret);

    const user = await userModel.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        status: "fail",
        message: "User no longer exists",
      });
    }

    const newAccessToken = generateAccessToken({
      id: user.id,
      email: user.email,
    });

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({
      status: "success",
      message: "Access token refreshed",
    });
  } catch (err) {
    return res.status(401).json({
      status: "fail",
      message: err.message,
    });
  }
};
