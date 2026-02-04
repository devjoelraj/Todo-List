import apiClient from "../apiClient";

export const postCreateTodoServices = async (bodycontent) => {
  console.log(bodycontent, "postcreate");
  try {
    const postresponse = await apiClient.post("/todo", bodycontent);
    if (postresponse.status === 200 || postresponse.status === 201) {
      return postresponse.data;
    } else {
      return "invaild";
    }
  } catch (e) {
    console.warn(e);
    return "invaild";
  }
};

export const deleteTodoTaskServices = async (id) => {
  console.log(id, "delete");
  try {
    const deleteResponse = await apiClient.delete(`/todo/${id}`);
    if (deleteResponse.status === 200 || deleteResponse.status === 201) {
      return deleteResponse.data;
    } else {
      return "invaild";
    }
  } catch (e) {
    console.warn(e);
    return "invaild";
  }
};

export const updateTodoServices = async ({ bodycontent, id }) => {
  console.log(bodycontent, "updatebodycontent");
  try {
    const updateResponse = await apiClient.patch(`/todo/${id}`, bodycontent);
    if (updateResponse.status === 200 || updateResponse.status) {
      return updateResponse.data;
    } else {
      return "invaild";
    }
  } catch (e) {
    console.warn(e);
    return "invaild";
  }
};

export const getAllTodoList = async () => {
  const getResponse = await apiClient.get("/todo");
  try {
    if (getResponse.status === 200 || getResponse.status === 201) {
      return getResponse.data;
    } else {
      return "invaild";
    }
  } catch (e) {
    console.warn(e);
    return "invaild";
  }
};
