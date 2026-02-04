import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../controllers/todo.controller.js";

const router = express.Router();

router.use(authenticate);

router.post("/", createTodo);

router.get("/", getTodos);
router.patch("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;
