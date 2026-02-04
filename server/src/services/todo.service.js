import Todo from "../models/todo.model.js";

export const createTodoService = async ({ task, userId }) => {
  if (!task) throw new Error("task is needed");

  const todo = await Todo.create({
    task,
    user: userId,
  });
  return todo;
};

export const getTodosService = async (userId) => {
  const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });
  return todos;
};

export const updateTodoService = async ({ userId, taskId, updates }) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: taskId, user: userId },
    updates,
    { new: true }
  );

  if (!todo) {
    throw new Error("Todo not found or unauthorized");
  }

  return todo;
};
export const deleteTodoService = async ({ taskId, userId }) => {
  const todo = await Todo.findOneAndDelete({
    _id: taskId,
    user: userId,
  });

  if (!todo) {
    throw new Error("Todo not found or unauthorized");
  }

  return todo;
};
