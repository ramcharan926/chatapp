import axios from "axios";

export const axiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:3000/api"
      : "https://chatapp-34h8.onrender.com/api",
  withCredentials: true,
});

let getTokenFunction = null;

export const setGetTokenFunction = (getToken) => {
  getTokenFunction = getToken;
};

axiosInstance.interceptors.request.use(async (config) => {
  if (getTokenFunction) {
    const token = await getTokenFunction();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});