import apiClient from "../apiClient";

export const registerService = async (userData) => {
  try {
    const response = await apiClient.post("/auth/register", userData);

    if (response.status === 200 || response.status === 201) {
      return response.data;
    }

    return "invalid";
  } catch (error) {
    console.warn("Register Error:", error.message);
    return "invalid";
  }
};

export const loginService = async (loginData) => {
  try {
    const response = await apiClient.post("/auth/login", loginData);

    if (response.status === 200) {
      return response.data;
    }

    return "invalid";
  } catch (error) {
    console.warn("Login Error:", error.message);
    return "invalid";
  }
};
