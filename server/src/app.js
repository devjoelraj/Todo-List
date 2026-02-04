import express from "express";
import { logger } from "./middlewares/logger.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import authRouter from "./routes/auth.routes.js";
import todoRouter from "./routes/todo.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use("/auth", authRouter);
app.use("/todo", todoRouter);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Backend service is running",
  });
});

app.use(errorHandler);
export default app;
