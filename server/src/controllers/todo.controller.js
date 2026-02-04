import {
  createTodoService,
  deleteTodoService,
  getTodosService,
  updateTodoService,
} from "../services/todo.service.js";

export const createTodo = async (req, res, next) => {
  try {
    const todo = await createTodoService({
      task: req.body.task,
      userId: req.user.id,
    });

    res.status(201).json({
      status: "success",
      data: todo,
    });
  } catch (err) {
    next(err);
  }
};

export const getTodos = async (req, res, next) => {
  try {
    const todos = await getTodosService(req.user.id);

    res.status(200).json({
      status: "success",
      data: todos,
    });
  } catch (err) {
    next(err);
  }
};

export const updateTodo = async (req, res, next) => {
  try {
    const todo = await updateTodoService({
      taskId: req.params.id,
      userId: req.user.id,
      updates: req.body,
    });

    res.status(200).json({
      status: "success",
      data: todo,
    });
  } catch (err) {
    next(err);
  }
};
export const deleteTodo = async (req, res, next) => {
  try {
    await deleteTodoService({
      taskId: req.params.id,
      userId: req.user.id,
    });

    res.status(200).json({
      status: "success",
      message: "Todo deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
