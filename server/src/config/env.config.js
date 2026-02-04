import dotenv from "dotenv";

dotenv.config();

export const port = process.env.PORT || 5000;
export const accessTokenSecret = process.env.JWT_SECRET;
export const refreshTokenSecret = process.env.JWT_REFRESH_SECRET;
