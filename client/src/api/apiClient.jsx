import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve();
    }
  });
  failedQueue = [];
};

const refreshAccessToken = async () => {
  try {
    const res = await axios.get("http://localhost:3000/auth/refresh-token", {
      withCredentials: true,
    });

    if (res?.data?.status === "success") {
      return true;
    }
    return false;
  } catch (err) {
    return false;
  }
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => apiClient(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      return new Promise(async (resolve, reject) => {
        const success = await refreshAccessToken();
        if (success) {
          processQueue(null);
          resolve(apiClient(originalRequest));
        } else {
          processQueue(error);
          reject(error);
        }
        isRefreshing = false;
      });
    }

    return Promise.reject(error);
  }
);

export default apiClient;
