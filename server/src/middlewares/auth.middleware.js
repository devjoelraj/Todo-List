import jwt from "jsonwebtoken";
import { accessTokenSecret } from "../config/env.config.js";

export const authenticate = (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({ status: "fail", message: "Unauthorized" });
    }

    const decoded = jwt.verify(token, accessTokenSecret);

    req.user = { id: decoded.id, email: decoded.email };

    next();
  } catch (err) {
    return res.status(401).json({ status: "fail", message: "Invalid token" });
  }
};
