import User from "../models/user.model.js";

import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/token.util.js";

export const registerUser = async ({ email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashedPassword });

  return user;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });

  if (!user) throw new Error("user not existing");
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("invaild credentials");

  const payload = { id: user.id, email: user.email };

  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  return { user, accessToken, refreshToken };
};
