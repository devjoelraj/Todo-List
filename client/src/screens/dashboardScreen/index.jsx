import React, { useEffect, useState } from "react";
import {
  deleteTodoTaskServices,
  getAllTodoList,
  postCreateTodoServices,
  updateTodoServices,
} from "../../api/services/todoServices";
import "./index.css";

const TodoList = () => {
  const [taskList, setTaskList] = useState("");
  const [renderingList, setRenderingList] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await getAllTodoList();
        if (res?.status === "success") {
          setRenderingList(res.data);
        }
      } catch (err) {
        console.warn(err);
      }
    };

    fetchTodos();
  }, []);

  const handleCreate = async () => {
    if (!taskList.trim()) return;

    try {
      const res = await postCreateTodoServices({ task: taskList });
      if (res?.status === "success") {
        const updated = await getAllTodoList();
        setRenderingList(updated.data);
        setTaskList("");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await deleteTodoTaskServices(id);
      if (res?.status === "success") {
        setRenderingList((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const handleToggle = async (_id, currentStatus) => {
    try {
      const bodyContent = {
        completed: !currentStatus,
      };

      const res = await updateTodoServices(_id, bodyContent);

      if (res?.status === "success") {
        setRenderingList((prev) =>
          prev.map((item) => (item._id === _id ? res.data : item))
        );
      }
    } catch (err) {
      console.warn("Toggle failed:", err);
    }
  };

  const autoResize = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  };

  return (
    <div className="todo">
      <h2 className="todo__title">To-Do List</h2>
      <div className="todo__input">
        <textarea
          value={taskList}
          onChange={(e) => {
            setTaskList(e.target.value);
            autoResize(e);
          }}
          className="todo__input-field"
          placeholder="Enter task..."
          rows={1}
        />

        <button className="todo__submit-btn" onClick={handleCreate}>
          Add
        </button>
      </div>

      <ul className="todo__list">
        {renderingList.map((item) => (
          <li key={item._id} className="todo__item">
            <div className="todo__item-left">
              <input
                type="checkbox"
                className="todo__checkbox"
                checked={item.completed}
                onChange={() => handleToggle(item._id, item.completed)}
              />
              <p
                className={`todo__text ${
                  item.completed ? "todo__text--done" : ""
                }`}
                aria-multiline
              >
                {item.task}
              </p>
            </div>

            <div className="todo__item-right">
              <button
                className="todo__delete-btn"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
